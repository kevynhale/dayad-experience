import React, { useState, useMemo, useEffect } from "react";
import { ConversationLayout, ConversationListItem } from "@/components/ConversationLayout";
import { ConversationContent } from "@/components/ConversationContent";
import { User, Mail, MailOpen, Smartphone, Facebook, MessageCircle, ImageIcon } from "lucide-react";
import { ConversationFilters } from "@/components/ConversationFilters";
import { useUser } from "@/context/UserContext";
import { useAccount } from "@/context/AccountContext";
import { useInboxFilter } from "@/context/InboxFilterContext";
import { useConversations } from "@/context/ConversationContext";
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { formatPhoneNumber } from "@/lib/utils";

// Use GoTo green for unread indicator
const GOTO_GREEN = "#1b8756";

// Helper to render channel icon
function ChannelIcon({ channel }: { channel?: string }) {
  const iconProps = { className: "w-4 h-4 text-gray-400" };
  switch (channel) {
    case "email":
      return <Mail {...iconProps} />;
    case "sms":
      return <Smartphone {...iconProps} />;
    case "webchat":
      return <MessageCircle {...iconProps} />;
    case "facebook":
      return <Facebook {...iconProps} />;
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
    default:
      return null;
  }
}

// Helper to render assigned user avatar (16x16)
function AssignedUserAvatar({ assignedUser }: { assignedUser?: { avatar: string; name: string } }) {
  if (!assignedUser) return null;
  return (
    <span
      className="ml-1 flex items-center"
      title={assignedUser.name}
      style={{
        width: 16,
        height: 16,
        minWidth: 16,
        minHeight: 16,
        borderRadius: "50%",
        overflow: "hidden",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#eee",
      }}
    >
      {assignedUser.avatar ? (
        <img
          src={assignedUser.avatar}
          alt={assignedUser.name}
          style={{
            width: 16,
            height: 16,
            objectFit: "cover",
            borderRadius: "50%",
            display: "block",
          }}
        />
      ) : (
        <User className="w-4 h-4 text-gray-400" />
      )}
    </span>
  );
}

// Group conversations by group property
const groupConversations = (list: ConversationListItem[]) => {
  const groupMap: Record<string, ConversationListItem[]> = {};
  list.forEach((item) => {
    const group = item.group || "Other";
    if (!groupMap[group]) groupMap[group] = [];
    groupMap[group].push(item);
  });
  return groupMap;
};

const GROUPS = ["Today", "Yesterday", "This month", "Last month"];

export default function AllInboxes() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showContactPanel, setShowContactPanel] = useState(false);
  const { status, setStatus, team, setTeam, inbox, setInbox } = useInboxFilter();
  const { conversations, setConversations } = useConversations();
  const { currentUser } = useUser();
  const { data } = useAccount();

  // Track hovered conversation id
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filteredConversations = useMemo(() => {
    return conversations
      .filter(c => c.status === 'open')
      .filter(c => {
        if (status === 'unread' && !c.unread) return false;
        if (team.length > 0) {
          if (team.includes('unassigned') && c.assignedUser) return false;
          if (!team.includes('unassigned') && (!c.assignedUser || !team.includes(c.assignedUser.id.toString()))) return false;
        }
        if (inbox.length > 0 && !inbox.includes(c.inboxId.toString())) return false;
        return true;
      });
  }, [conversations, status, team, inbox]);

  const groupMap = groupConversations(filteredConversations);

  // Use ConversationContent for the selected conversation
  function renderConversation(item?: ConversationListItem) {
    if (!item) return null;
    return <ConversationContent 
      item={item}
      onBack={() => setSelectedId(null)}
    />;
  }

  function renderContactPanel() {
    return (
      <div className="flex flex-col items-center justify-center h-full px-6">
        <span className="flex items-center justify-center rounded-full bg-gray-200 w-16 h-16 mb-4">
          <User className="w-8 h-8 text-gray-500" />
        </span>
        <div className="text-lg font-bold text-black mb-1">Contact Panel</div>
        <div className="text-base text-gray-600">Contact details and actions go here.</div>
      </div>
    );
  }

  // Toggle unread state for a conversation
  function handleToggleUnread(id: string) {
    setConversations(prev =>
      prev.map(conv =>
        conv.id === id ? { ...conv, unread: !conv.unread } : conv
      )
    );
  }

  const getDateLabel = (date: Date) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const messageDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());

    if (messageDate.getTime() === today.getTime()) return "Today";
    return "Older";
  };

  // Custom list item renderer to add hover state, action icon, etc.
  function renderListItem(item: ConversationListItem, isSelected: boolean, onClick: () => void) {
    const isHovered = hoveredId === item.id;
    const bgColor = isHovered
      ? "#e9ecef"
      : isSelected
      ? "#eaf4ef"
      : "#fff";
    
    const canToggleUnread = !item.assignedUser || item.assignedUser.id === currentUser?.id;

    const isToday = getDateLabel(item.date) === "Today";
    const timeDisplay = isToday ? item.lastTime : item.date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    const inboxName = data.inboxes.find((i: any) => i.id === item.inboxId)?.name || "Unknown Inbox";
    const channelNumber = data.inboxes.find((i: any) => i.id === item.inboxId)?.channels[0]?.number || item.number;

    return (
      <li
        key={item.id}
        className={`relative flex items-stretch gap-2 cursor-pointer transition rounded-md`}
        style={{
          background: bgColor,
          borderLeft: "none",
          boxShadow: isSelected
            ? "none"
            : "0 2px 8px 0 rgba(60,60,60,0.06)",
          minHeight: 76,
          marginBottom: '6px',
          padding: "0.7rem 1rem 0.7rem 0.7rem",
          alignItems: "flex-start",
          borderRadius: 8,
        }}
        tabIndex={0}
        onClick={onClick}
        onMouseEnter={() => setHoveredId(item.id)}
        onMouseLeave={() => setHoveredId(null)}
      >
        {/* Green line for unread, inset so border radius is visible */}
        {item.unread && (
          <span
            className="absolute"
            style={{
              left: 0,
              top: 0,
              width: 4,
              height: "100%",
              background: GOTO_GREEN,
              borderRadius: "8px 0 0 8px",
              zIndex: 2,
            }}
          />
        )}
        <span className="flex items-center justify-center rounded-full bg-gray-200 w-8 h-8 text-gray-500 font-bold text-base flex-shrink-0 mt-1">
          <User className="w-5 h-5" />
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
          <span className="text-xs text-gray-500 flex items-center" style={{ minHeight: 24 }}>
            {/* On hover: hide timestamp, show action icon to the left of channel icon */}
            {isHovered ? (
              <>
                <button
                  type="button"
                  aria-label={item.unread ? "Mark as read" : "Mark as unread"}
                  onClick={e => {
                    e.stopPropagation();
                    handleToggleUnread(item.id);
                  }}
                  className={`flex items-center justify-center transition ${!canToggleUnread ? 'opacity-50 cursor-not-allowed' : ''}`}
                  style={{
                    width: 24,
                    height: 24,
                    minWidth: 16,
                    minHeight: 16,
                    marginRight: 4,
                    background: "#fff",
                    border: "1px solid #e5e7eb",
                    borderRadius: 5,
                    boxShadow: "0 4px 16px 0 rgba(60,60,60,0.13), 0 1.5px 4px 0 rgba(60,60,60,0.10)",
                    padding: 0,
                  }}
                  tabIndex={0}
                  disabled={!canToggleUnread}
                >
                  {item.unread ? (
                    <Mail className="w-4 h-4 text-gray-700" />
                  ) : (
                    <MailOpen className="w-4 h-4 text-gray-700" />
                  )}
                </button>
              </>
            ) : (
              timeDisplay
            )}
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
  }

  const handleSelect = (id: string | null) => {
    if (id) {
      setConversations(prev =>
        prev.map(c => (c.id === id ? { ...c, unread: false } : c))
      );
    }
    setSelectedId(id);
    setShowContactPanel(false);
  };

  return (
    <ConversationLayout
      list={filteredConversations}
      groups={GROUPS}
      groupMap={groupMap}
      selectedId={selectedId}
      onSelect={handleSelect}
      renderConversation={renderConversation}
      showContactPanel={showContactPanel}
      renderContactPanel={renderContactPanel}
      filters={<ConversationFilters status={status} setStatus={setStatus} team={team} setTeam={setTeam} inbox={inbox} setInbox={setInbox} />}
      emptyState={
        <div className="flex flex-col items-center">
          <span className="flex items-center justify-center rounded-full bg-gray-200 w-16 h-16 mb-4">
            <User className="w-8 h-8 text-gray-500" />
          </span>
          <div className="text-base text-gray-500">Select a conversation to read.</div>
        </div>
      }
      showSearch={false}
      renderListItem={renderListItem}
    />
  );
}