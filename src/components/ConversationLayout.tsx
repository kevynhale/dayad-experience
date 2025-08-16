import React from "react";
import {
  MessageSquare,
  ChevronDown,
  Users,
  Search,
  Mail,
  MessageCircle,
  Smartphone,
  Facebook,
  Plus,
  RotateCcw,
  Image as ImageIcon,
} from "lucide-react";
import { useInboxFilter } from "@/context/InboxFilterContext";
import { useIsMobile } from "@/hooks/use-is-mobile";
import { Message } from "@/data/conversationModel";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { useAccount } from "@/context/AccountContext";
import { formatPhoneNumber } from "@/lib/utils";

export type ConversationListItem = {
  id: string;
  name: string;
  number: string;
  contactName: string;
  contactId?: string | null;
  lastMessage?: string;
  lastTime?: string;
  date: Date; // Added for accurate sorting
  unread?: boolean;
  group?: string;
  meta?: string;
  isSelected?: boolean;
  channel?: "email" | "sms" | "whatsapp" | "facebook" | "webchat";
  assignedUser?: { avatar: string; name: string; id: number };
  inboxId: number;
  lastMessageFrom: 'contact' | 'user' | 'team';
  lastMessageUser?: string;
  attachment?: 'image' | 'file';
  messages: Message[];
};

export type ConversationLayoutProps = {
  list: ConversationListItem[];
  groups: string[];
  groupMap: Record<string, ConversationListItem[]>;
  selectedId?: string | null;
  onSelect: (id: string | null) => void;
  renderConversation?: (item: ConversationListItem | undefined) => React.ReactNode;
  showContactPanel?: boolean;
  renderContactPanel?: () => React.ReactNode;
  filters?: React.ReactNode;
  emptyState?: React.ReactNode;
  showSearch?: boolean;
  renderListItem?: (
    item: ConversationListItem,
    isSelected: boolean,
    onClick: () => void
  ) => React.ReactNode;
};

function ChannelIcon({ channel }: { channel?: string }) {
  const iconProps = { className: "w-4 h-4 text-gray-400" };
  switch (channel) {
    case "email":
      return <Mail {...iconProps} />;
    case "sms":
      return <Smartphone {...iconProps} />;
    case "whatsapp":
      return (
        <span className="inline-block" title="WhatsApp">
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" className="text-gray-400">
            <circle cx="12" cy="12" r="10" stroke="#9ca3af" strokeWidth="2" fill="none"/>
            <path d="M7.5 9.5c.5 2 2.5 4 4.5 4.5" stroke="#9ca3af" strokeWidth="1.5" fill="none"/>
            <circle cx="16" cy="8" r="1" fill="#9ca3af"/>
          </svg>
        </span>
      );
    case "facebook":
      return <Facebook {...iconProps} />;
    case "webchat":
      return <MessageCircle {...iconProps} />;
    default:
      return <span style={{ width: 16, height: 16, display: "inline-block" }} />;
  }
}

function AssignedUserAvatar({ assignedUser }: { assignedUser?: { avatar: string; name: string } }) {
  if (!assignedUser) {
    return <span style={{ width: 20, height: 20, display: "inline-block", borderRadius: "50%" }} />;
  }
  return (
    <span
      className="block rounded-full border border-white shadow"
      style={{
        width: 20,
        height: 20,
        overflow: "hidden",
        background: "#eee",
      }}
      title={assignedUser.name}
    >
      {assignedUser.avatar ? (
        <img
          src={assignedUser.avatar}
          alt={assignedUser.name}
          className="w-full h-full object-cover rounded-full"
        />
      ) : (
        <span className="flex items-center justify-center w-full h-full text-xs text-gray-500 font-bold">
          {assignedUser.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()}
        </span>
      )}
    </span>
  );
}

export function ConversationLayout({
  list,
  groups,
  groupMap,
  selectedId,
  onSelect,
  renderConversation,
  showContactPanel,
  renderContactPanel,
  filters,
  emptyState,
  showSearch = true,
  renderListItem,
}: ConversationLayoutProps) {
  const [search, setSearch] = React.useState("");
  const [sortDesc, setSortDesc] = React.useState(true);
  const { status, team, inbox, resetFilters } = useInboxFilter();
  const isMobile = useIsMobile();
  const { data } = useAccount();

  const isFiltered = status !== 'all' || team.length > 0 || inbox.length > 0;

  const filteredList = list.filter(
    (item) =>
      !showSearch ||
      search.trim() === "" ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      (item.lastMessage && item.lastMessage.toLowerCase().includes(search.toLowerCase()))
  );

  const sortedList = [...filteredList].sort((a, b) => {
    const timeA = a.date.getTime();
    const timeB = b.date.getTime();
    return sortDesc ? timeB - timeA : timeA - timeB;
  });

  const getDateLabel = (date: Date) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const messageDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());

    if (messageDate.getTime() === today.getTime()) return "Today";
    if (messageDate.getTime() === yesterday.getTime()) return "Yesterday";
    
    const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    if (messageDate >= thisMonth) return "This month";

    const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    if (messageDate >= lastMonth) return "Last month";

    return "Older";
  };

  const groupedAndSortedList = sortedList.reduce((acc, item) => {
    const label = getDateLabel(item.date);
    const lastItem = acc[acc.length - 1];
    if (!lastItem || (lastItem.type === 'item' && getDateLabel(lastItem.item.date) !== label)) {
      acc.push({ type: 'header', label });
    }
    acc.push({ type: 'item', item });
    return acc;
  }, [] as Array<{ type: 'header', label: string } | { type: 'item', item: ConversationListItem }>);


  const selected = list.find((c) => c.id === selectedId);

  const BG_GRAY = "#f7f7f7";
  const SELECTED_BG = "#eaf4ef";

  const showConversation = isMobile ? !!selectedId : true;
  const showList = isMobile ? !selectedId : true;

  const listPanelStyle: React.CSSProperties = {
    background: BG_GRAY,
    maxHeight: "calc(100vh - 46px)",
    height: "calc(100vh - 46px)",
    flex: "1 1 325px",
    minWidth: "250px",
    maxWidth: isMobile ? "100%" : "325px",
  };

  return (
    <div className="flex h-full min-h-0 w-full" style={{ background: BG_GRAY }}>
      {/* Conversation List Panel (middle column) */}
      {showList && (
        <div
          className="flex flex-col h-full pl-3 pr-3"
          style={listPanelStyle}
        >
          {/* Filter bar with reset icon */}
          <div
            className="flex flex-wrap items-center gap-2 pt-4 pb-1"
            style={{
              background: BG_GRAY,
              minHeight: 0,
              fontSize: 13,
              lineHeight: 1.2,
              marginBottom: 0,
              border: "none",
              rowGap: 6,
              // Remove paddingLeft, handled by px-3 above
              alignItems: "flex-start",
            }}
          >
            <button
              type="button"
              aria-label="Reset filters"
              onClick={resetFilters}
              className={`flex items-center justify-center rounded-full hover:bg-gray-200 transition p-0.5 mr-1 ${isFiltered ? 'text-black' : 'text-gray-300 cursor-not-allowed'}`}
              style={{
                width: 22,
                height: 22,
                minWidth: 22,
                minHeight: 22,
                marginRight: 2,
              }}
              tabIndex={0}
              disabled={!isFiltered}
            >
              <RotateCcw className="w-5 h-5" />
            </button>
            {filters}
          </div>
          <div style={{ height: 4 }} />
          {showSearch && (
            <div className="pb-2">
              <div className="relative w-full">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <Search className="w-5 h-5" />
                </span>
                <input
                  className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-gray-100 border-0 shadow-none"
                  placeholder="Search"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  type="text"
                  aria-label="Search"
                  style={{ fontSize: 16 }}
                />
              </div>
            </div>
          )}
          <div className="flex-1 min-h-0 overflow-y-auto pb-2" style={{ background: BG_GRAY }}>
            {groupedAndSortedList.map((entry, index) => {
              if (entry.type === 'header') {
                const isFirstHeader = index === 0;
                return (
                  <div key={entry.label + index} className="flex items-center justify-between px-0 pt-4 pb-2">
                    <div className="text-xs text-gray-500 font-semibold">{entry.label}</div>
                    {isFirstHeader && (
                      <button
                        className="flex items-center gap-1 text-xs text-gray-500 font-medium bg-transparent border-0 p-0 m-0 hover:underline"
                        style={{ fontSize: 12, fontWeight: 500, minWidth: 0 }}
                        type="button"
                        tabIndex={0}
                        onClick={() => setSortDesc((v) => !v)}
                      >
                        {sortDesc ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" style={{ transform: "rotate(180deg)" }} />
                        )}
                        {sortDesc ? 'Newest' : 'Oldest'}
                      </button>
                    )}
                  </div>
                );
              }
              const item = entry.item;
              const isSelected = selectedId === item.id;
              const isToday = getDateLabel(item.date) === "Today";
              const timeDisplay = isToday ? item.lastTime : item.date.toLocaleDateString([], { month: 'short', day: 'numeric' });
              const inboxName = data.inboxes.find((i: any) => i.id === item.inboxId)?.name || "Unknown Inbox";
              const channelNumber = data.inboxes.find((i: any) => i.id === item.inboxId)?.channels[0]?.number || item.number;

              if (renderListItem) {
                return <React.Fragment key={item.id}>{renderListItem(item, isSelected, () => onSelect(item.id))}</React.Fragment>;
              }
              // Default rendering if no custom renderListItem
              return (
                <li
                  key={item.id}
                  className={`relative flex items-stretch gap-2 cursor-pointer transition rounded-md
                    ${isSelected ? "" : "hover:shadow-sm"}
                  `}
                  style={{
                    background: isSelected ? SELECTED_BG : "#fff",
                    borderLeft: "none",
                    boxShadow: isSelected
                      ? "none"
                      : "0 2px 8px 0 rgba(60,60,60,0.06)",
                    minHeight: 76,
                    marginBottom: '6px',
                    padding: "0.7rem 1rem 0.7rem 0.7rem",
                    alignItems: "flex-start",
                  }}
                  tabIndex={0}
                  onClick={() => onSelect(item.id)}
                >
                  <span className="flex items-center justify-center rounded-full bg-gray-200 w-8 h-8 text-gray-500 font-bold text-base flex-shrink-0 mt-1">
                    <Users className="w-5 h-5" />
                  </span>
                  <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`${item.lastMessageFrom === 'contact' ? 'font-bold' : 'font-medium'} text-sm text-black truncate`}>{item.name}</span>
                    </div>
                    <div
                      className="text-xs text-gray-600"
                      style={{
                        lineHeight: 1.35,
                        fontWeight: 400,
                        marginBottom: 0,
                        marginTop: 0,
                        minHeight: 38,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        wordBreak: "break-word",
                      }}
                    >
                      {item.attachment === 'image' ? (
                        <span className="flex items-center gap-1"><ImageIcon className="w-4 h-4" /> 1 image</span>
                      ) : (
                        <>
                          {item.lastMessageFrom !== 'contact' ? `${item.lastMessageUser || item.lastMessageFrom}: ` : ''}
                          {item.lastMessage}
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 min-w-[60px] pt-0.5">
                    <span className="text-xs text-gray-500 flex items-center">
                      {timeDisplay}
                    </span>
                    <div className="flex items-center gap-1 mt-auto">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="flex items-center" style={{ height: 16 }}>
                              <ChannelIcon channel={item.channel} />
                            </span>
                          </TooltipTrigger>
                          <TooltipContent>
                            <div className="text-sm">
                              <p className="font-semibold">{item.channel?.toUpperCase()} ({formatPhoneNumber(channelNumber)})</p>
                              <p>{item.date.toLocaleString()}</p>
                              <p>Inbox: {inboxName}</p>
                            </div>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <AssignedUserAvatar assignedUser={item.assignedUser} />
                    </div>
                  </div>
                </li>
              );
            })}
          </div>
        </div>
      )}
      {/* Conversation Content Panel (right column) */}
      {showConversation && (
        <div
          className="flex-1 min-w-0 flex flex-col h-full"
          style={{ background: BG_GRAY, paddingTop: 12, paddingRight: isMobile ? 6 : 12, paddingLeft: isMobile ? 12 : 0 }}
        >
          {!selectedId ? (
            <div className="flex flex-1 items-center justify-center">
              {emptyState || (
                <div className="flex flex-col items-center">
                  <MessageSquare className="w-12 h-12 text-gray-400 mb-4" />
                  <div className="text-base text-gray-500">Select a conversation to read.</div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex-1 flex flex-row min-h-0">
              {/* Main conversation area with top/right padding and top border radius */}
              <div
                className="flex-1 min-w-0 bg-white h-full rounded-t-2xl"
              >
                {renderConversation ? renderConversation(selected) : null}
              </div>
              {showContactPanel && renderContactPanel && (
                <div
                  className="w-[340px] min-w-[280px] max-w-[400px] border-l border-gray-200 bg-white flex flex-col"
                  style={{
                    position: "sticky",
                    top: 0,
                    height: "100%",
                    maxHeight: "100%",
                    overflowY: "auto",
                  }}
                >
                  {renderContactPanel()}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}