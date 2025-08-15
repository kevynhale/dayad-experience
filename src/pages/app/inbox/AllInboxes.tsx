import React, { useState } from "react";
import { ConversationLayout, ConversationListItem } from "@/components/ConversationLayout";
import { ConversationContent } from "@/components/ConversationContent";
import { User, Mail, MailOpen, Smartphone, Facebook, MessageCircle } from "lucide-react";
import { ConversationFilters } from "@/components/ConversationFilters";
import { useUser } from "@/context/UserContext";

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

// Mock data for demonstration
const MOCK_CONVERSATIONS: ConversationListItem[] = [
  {
    id: "1",
    name: "test test",
    contactName: "test test",
    lastMessage: "yo!",
    lastTime: "1:13 PM",
    group: "Today",
    unread: false,
    meta: "1 member",
    channel: "sms",
    assignedUser: {
      name: "Kevyn Hale",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
  },
  {
    id: "2",
    name: "VIP Client",
    contactName: "Liam Johnson",
    lastMessage: "Thank you for your help!",
    lastTime: "9:45 AM",
    group: "Today",
    unread: false,
    meta: "1 member",
    channel: "sms",
    // No assigned user
  },
  {
    id: "3",
    name: "Sales",
    contactName: "Olivia Brown",
    lastMessage: "Can we schedule a call?",
    lastTime: "Yesterday",
    group: "This month",
    unread: true,
    meta: "5 members",
    channel: "webchat",
    assignedUser: {
      name: "Ava Smith",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
  },
  {
    id: "4",
    name: "Marketing",
    contactName: "Noah Lee",
    lastMessage: "Campaign launch update.",
    lastTime: "Jul 10",
    group: "This month",
    unread: false,
    meta: "2 members",
    channel: "facebook",
  },
  {
    id: "5",
    name: "General Inquiries",
    contactName: "Emma Wilson",
    lastMessage: "How do I reset my password?",
    lastTime: "Jun 28",
    group: "Last month",
    unread: false,
    meta: "4 members",
    channel: "whatsapp",
  },
];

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

const GROUPS = ["Today", "This month", "Last month"];

export default function AllInboxes() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showContactPanel, setShowContactPanel] = useState(false);
  const [conversations, setConversations] = useState(MOCK_CONVERSATIONS);
  const { currentUser } = useUser();

  // Filter state
  const [status, setStatus] = useState("all");
  const [team, setTeam] = useState<string[]>([]);
  const [inbox, setInbox] = useState<string[]>([]);

  // Track hovered conversation id
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const groupMap = groupConversations(conversations);

  // Use ConversationContent for the selected conversation
  function renderConversation(item?: ConversationListItem) {
    if (!item) return null;
    return <ConversationContent name={item.name} number="+1 385-390-1421" />;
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

  // Custom list item renderer to add hover state, action icon, etc.
  function renderListItem(item: ConversationListItem, isSelected: boolean, onClick: () => void) {
    const isHovered = hoveredId === item.id;
    const bgColor = isHovered
      ? "#e9ecef"
      : isSelected
      ? "#eaf4ef"
      : "#fff";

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
          marginBottom: 0,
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
            <span className="text-sm text-black truncate">{item.name}</span>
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
            {item.contactName ? (
              <span className="text-gray-900">{item.contactName}: </span>
            ) : null}
            {item.lastMessage}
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
                  className="flex items-center justify-center transition"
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
                >
                  {item.unread ? (
                    <Mail className="w-4 h-4 text-gray-700" />
                  ) : (
                    <MailOpen className="w-4 h-4 text-gray-700" />
                  )}
                </button>
                <span className="flex items-center" style={{ height: 16 }}>
                  <ChannelIcon channel={item.channel} />
                  <AssignedUserAvatar assignedUser={item.assignedUser} />
                </span>
              </>
            ) : (
              <>
                {item.lastTime}
                <span className="ml-2 flex items-center" style={{ height: 16 }}>
                  <ChannelIcon channel={item.channel} />
                  <AssignedUserAvatar assignedUser={item.assignedUser} />
                </span>
              </>
            )}
          </span>
        </div>
      </li>
    );
  }

  const handleSetStatus = (newStatus: string) => {
    if (newStatus === 'unread' && currentUser) {
      setStatus('unread');
      setTeam([currentUser.id.toString()]);
    } else {
      setStatus(newStatus);
    }
  };

  return (
    <ConversationLayout
      list={conversations}
      groups={GROUPS}
      groupMap={groupMap}
      selectedId={selectedId}
      onSelect={id => {
        setSelectedId(id);
        setShowContactPanel(false);
      }}
      renderConversation={renderConversation}
      showContactPanel={showContactPanel}
      renderContactPanel={renderContactPanel}
      filters={<ConversationFilters status={status} setStatus={handleSetStatus} team={team} setTeam={setTeam} inbox={inbox} setInbox={setInbox} />}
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