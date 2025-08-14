import React from "react";
import { MessageSquare, ChevronDown, ChevronRight, Users, Search, Mail, MessageCircle, Smartphone, Facebook, Plus } from "lucide-react";

export type ConversationListItem = {
  id: string;
  name: string;
  avatar?: string;
  lastMessage?: string;
  lastTime?: string;
  unread?: boolean;
  group?: string;
  meta?: string;
  isSelected?: boolean;
  channel?: "email" | "sms" | "whatsapp" | "facebook" | "webchat";
  assignedUser?: { avatar: string; name: string };
};

export type ConversationLayoutProps = {
  list: ConversationListItem[];
  groups: string[];
  groupMap: Record<string, ConversationListItem[]>;
  selectedId?: string | null;
  onSelect: (id: string) => void;
  renderConversation?: (item: ConversationListItem | undefined) => React.ReactNode;
  showContactPanel?: boolean;
  renderContactPanel?: () => React.ReactNode;
  filters?: React.ReactNode;
  emptyState?: React.ReactNode;
  showSearch?: boolean;
};

function ChannelIcon({ channel }: { channel?: string }) {
  // All icons are gray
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
      // Always reserve space for the icon
      return <span style={{ width: 16, height: 16, display: "inline-block" }} />;
  }
}

function AssignedUserAvatar({ assignedUser }: { assignedUser?: { avatar: string; name: string } }) {
  if (!assignedUser) {
    // Always reserve space for the avatar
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
}: ConversationLayoutProps) {
  const [search, setSearch] = React.useState("");
  const [sortDesc, setSortDesc] = React.useState(true);
  const [selectedFilter, setSelectedFilter] = React.useState("All");

  const filteredMap: typeof groupMap = {};
  groups.forEach((g) => {
    filteredMap[g] = (groupMap[g] || []).filter(
      (item) =>
        !showSearch ||
        search.trim() === "" ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        (item.lastMessage && item.lastMessage.toLowerCase().includes(search.toLowerCase()))
    );
  });

  const selected = list.find((c) => c.id === selectedId);

  // Colors
  const BG_GRAY = "#f7f7f7";
  const SELECTED_BG = "#eaf4ef";

  // Filter options
  const filterOptions = [
    { label: "All" },
    { label: "Team members" },
    { label: "Inbox" },
    { label: "Filter", plus: true },
  ];

  return (
    <div className="flex h-full min-h-0 w-full" style={{ background: BG_GRAY }}>
      {/* Conversation List Panel (middle column) */}
      <div
        className="flex flex-col min-w-[340px] max-w-[400px] w-[380px] h-full"
        style={{ background: BG_GRAY, borderRight: "1px solid #e5e7eb" }}
      >
        {/* Cleaned up filter bar */}
        <div
          className="flex flex-wrap items-center gap-2 px-4 pt-4 pb-1"
          style={{
            background: BG_GRAY,
            minHeight: 0,
            fontSize: 13,
            lineHeight: 1.2,
            marginBottom: 0,
            border: "none",
            rowGap: 6,
          }}
        >
          {filterOptions.map((opt, i) => {
            const isSelected = selectedFilter === opt.label;
            return (
              <button
                key={opt.label}
                className={`flex items-center gap-1 rounded-full transition-colors
                  ${isSelected
                    ? "bg-[#316be8] text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                  }
                `}
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  padding: "3px 14px",
                  border: "none",
                  minHeight: 0,
                  minWidth: 0,
                  boxShadow: "none",
                  marginRight: 0,
                  outline: "none",
                  cursor: "pointer",
                }}
                type="button"
                tabIndex={0}
                onClick={() => setSelectedFilter(opt.label)}
              >
                {opt.plus ? (
                  <Plus className="w-4 h-4 mr-1" />
                ) : null}
                {opt.label}
                {opt.label !== "Filter" && (
                  isSelected
                    ? <ChevronDown className="w-4 h-4 ml-1" />
                    : <ChevronRight className="w-4 h-4 ml-1" />
                )}
                {opt.label === "Filter" && null}
              </button>
            );
          })}
        </div>
        {/* Search bar (optional, not shown in All Inboxes) */}
        {showSearch && (
          <div className="px-4 pb-2">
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
        {/* Conversation list */}
        <div className="flex-1 min-h-0 overflow-y-auto px-0 pb-2" style={{ background: BG_GRAY }}>
          {groups.map((group) =>
            filteredMap[group] && filteredMap[group].length > 0 ? (
              <div key={group} className="mb-2">
                {/* Group label and sort control */}
                <div className="flex items-center justify-between px-4 pt-4 pb-2">
                  <div className="text-xs text-gray-500 font-semibold">{group}</div>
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
                      <ChevronUp className="w-4 h-4" />
                    )}
                    Newest
                  </button>
                </div>
                <ul className="flex flex-col gap-2 px-2">
                  {filteredMap[group]
                    .sort((a, b) =>
                      sortDesc
                        ? (b.lastTime || "").localeCompare(a.lastTime || "")
                        : (a.lastTime || "").localeCompare(b.lastTime || "")
                    )
                    .map((item) => {
                      const isSelected = selectedId === item.id;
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
                            marginBottom: 0,
                            padding: "0.7rem 1rem 0.7rem 0.7rem",
                            alignItems: "flex-start",
                          }}
                          tabIndex={0}
                          onClick={() => onSelect(item.id)}
                        >
                          {/* Main avatar */}
                          <span className="flex items-center justify-center rounded-full bg-gray-200 w-8 h-8 text-gray-500 font-bold text-base flex-shrink-0 mt-1">
                            <Users className="w-5 h-5" />
                          </span>
                          {/* Card content */}
                          <div className="flex-1 min-w-0 flex flex-col justify-center">
                            <div className="flex items-center gap-2 mb-0.5">
                              <span className="font-bold text-sm text-black truncate">{item.name}</span>
                            </div>
                            <div
                              className="text-sm text-gray-600"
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
                              {item.lastMessage}
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-1 min-w-[60px] pt-0.5">
                            <span className="text-xs text-gray-500 flex items-center">
                              {item.lastTime}
                              <span className="ml-2 flex items-center" style={{ height: 16 }}>
                                <ChannelIcon channel={item.channel} />
                              </span>
                            </span>
                          </div>
                          {/* Top right: assigned user only (no channel icon here) */}
                          <div className="absolute top-2 right-3 flex items-center gap-1 z-10" style={{ minWidth: 40 }}>
                            <AssignedUserAvatar assignedUser={item.assignedUser} />
                          </div>
                        </li>
                      );
                    })}
                </ul>
              </div>
            ) : null
          )}
        </div>
      </div>
      {/* Conversation Content Panel (right column) */}
      <div className="flex-1 min-w-0 flex flex-col h-full" style={{ background: BG_GRAY }}>
        {!selectedId ? (
          // Empty state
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
            {/* Main conversation area */}
            <div className={`flex-1 min-w-0 bg-white h-full`}>
              {renderConversation ? renderConversation(selected) : null}
            </div>
            {/* Contact panel (optional, rightmost) */}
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
    </div>
  );
}