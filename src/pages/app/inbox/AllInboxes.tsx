import React, { useState } from "react";
import { ConversationLayout, ConversationListItem } from "@/components/ConversationLayout";
import { User } from "lucide-react";

// Use GoTo green for unread indicator
const GOTO_GREEN = "#1b8756";

// Helper to render channel icon
function ChannelIcon({ channel }: { channel?: string }) {
  // ...omitted for brevity, not used in this file...
  return null;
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
    name: "+1 438-816-9322",
    number: "+1 438-816-9322",
    contactName: "Adolfo Farias",
    lastMessage: "test",
    lastTime: "5 days ago",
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
    number: "+1 438-700-6367",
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
    number: "+1 438-700-1111",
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
    number: "+1 438-700-2222",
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
    number: "+1 438-700-3333",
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

  // Track hovered conversation id
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const groupMap = groupConversations(conversations);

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
            {item.lastTime}
          </span>
        </div>
      </li>
    );
  }

  // Only a single ConversationLayout is rendered, and the conversation content is rendered directly (not as another ConversationLayout)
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
      showContactPanel={showContactPanel}
      renderContactPanel={undefined}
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