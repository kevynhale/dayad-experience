import React, { useState } from "react";
import { ConversationLayout, ConversationListItem } from "@/components/ConversationLayout";
import { User, Mail, Smartphone, MessageCircle, Facebook, MailOpen } from "lucide-react";

// --- Add this mock data for demo purposes ---
const MOCK_CONVERSATIONS: ConversationListItem[] = [
  {
    id: "1",
    name: "Martin Millet",
    number: "+1 438-700-6367",
    unread: true,
    lastMessage: "Hello this is a utility message",
    lastTime: "9:50 AM",
    channel: "sms",
    assignedUser: null,
  },
  {
    id: "2",
    name: "test test",
    number: "+1 438-700-6368",
    unread: false,
    lastMessage: "yo!",
    lastTime: "1:13 PM",
    channel: "sms",
    assignedUser: null,
  },
  {
    id: "3",
    name: "System",
    number: "+1 438-700-6369",
    unread: false,
    lastMessage: "This phone number and conversation were moved here from Campaigns Chat Queue",
    lastTime: "2:34 PM",
    channel: "system",
    assignedUser: null,
  },
];

export default function AllInboxes() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showContactPanel, setShowContactPanel] = useState(false);
  const [conversations, setConversations] = useState(MOCK_CONVERSATIONS);

  // Track hovered conversation id
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Dummy group function for demo
  function groupConversations(list: ConversationListItem[]) {
    return {
      Today: list,
    };
  }
  const groupMap = groupConversations(conversations);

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
              background: "#1b8756",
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
            {hoveredId === item.id ? (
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
                    <MailOpen className="w-4 h-4 text-black" />
                  ) : (
                    <Mail className="w-4 h-4 text-black" />
                  )}
                </button>
                <span className="flex items-center" style={{ height: 16 }}>
                  {/* ChannelIcon and AssignedUserAvatar can be left as placeholders */}
                </span>
              </>
            ) : (
              <>
                {item.lastTime}
                <span className="ml-2 flex items-center" style={{ height: 16 }}>
                  {/* ChannelIcon and AssignedUserAvatar can be left as placeholders */}
                </span>
              </>
            )}
          </span>
        </div>
      </li>
    );
  }

  return (
    <ConversationLayout
      list={conversations}
      groups={["Today"]}
      groupMap={groupMap}
      selectedId={selectedId}
      onSelect={id => {
        setSelectedId(id);
        setShowContactPanel(false);
      }}
      showContactPanel={showContactPanel}
      renderContactPanel={renderContactPanel}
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
      noPanelPadding={true}
    />
  );
}