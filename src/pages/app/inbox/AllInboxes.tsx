import React, { useState } from "react";
import { ConversationLayout, ConversationListItem } from "@/components/ConversationLayout";
import { User } from "lucide-react";

// Mock data for demonstration
const MOCK_CONVERSATIONS: ConversationListItem[] = [
  {
    id: "1",
    name: "Support Team",
    contactName: "Ava Smith",
    lastMessage: "We'll get back to you soon.",
    lastTime: "10:12 AM",
    group: "Today",
    unread: true,
    meta: "3 members",
    channel: "email",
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
  },
  {
    id: "3",
    name: "Sales",
    contactName: "Olivia Brown",
    lastMessage: "Can we schedule a call?",
    lastTime: "Yesterday",
    group: "This month",
    unread: false,
    meta: "5 members",
    channel: "webchat",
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

  const groupMap = groupConversations(MOCK_CONVERSATIONS);

  function renderConversation(item?: ConversationListItem) {
    if (!item) return null;
    return (
      <div className="flex flex-col h-full w-full items-center justify-center">
        <div className="flex flex-col items-center mt-24">
          <span className="flex items-center justify-center rounded-full bg-gray-200 w-16 h-16 mb-4">
            <User className="w-8 h-8 text-gray-500" />
          </span>
          <div className="text-2xl font-bold text-black mb-2">
            {item.contactName || item.name}
          </div>
          <div className="text-base text-gray-600 mb-4">{item.lastMessage}</div>
          <button
            className="text-blue-700 underline text-base"
            onClick={() => setShowContactPanel((v) => !v)}
            type="button"
          >
            {showContactPanel ? "Hide contact panel" : "Show contact panel"}
          </button>
        </div>
      </div>
    );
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

  return (
    <ConversationLayout
      list={MOCK_CONVERSATIONS}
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
      emptyState={
        <div className="flex flex-col items-center">
          <span className="flex items-center justify-center rounded-full bg-gray-200 w-16 h-16 mb-4">
            <User className="w-8 h-8 text-gray-500" />
          </span>
          <div className="text-base text-gray-500">Select a conversation to read.</div>
        </div>
      }
      showSearch={false}
    />
  );
}