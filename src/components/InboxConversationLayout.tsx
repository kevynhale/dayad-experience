import React, { useState } from "react";
import { User, Users, ChevronDown, ChevronUp, Filter, MessageSquare, MoreVertical, Paperclip, Smile, Send, Star, X, Mail, Phone, UserCircle2 } from "lucide-react";

// Mock data for conversations
const MOCK_CONVERSATIONS = [
  {
    id: "1",
    name: "test test",
    number: "+1 385-390-1421",
    avatar: "",
    lastMessage: "yo!",
    lastMessageTime: "Aug 1",
    group: "This month",
    unread: true,
    team: ["TT", "AB"],
    messages: [
      { id: "m1", sender: "test test", text: "yo!", time: "1:13 PM", date: "Aug 1", unread: true },
      { id: "m2", sender: "system", text: "This phone number and conversation were moved here from Campaigns Chat Queue", time: "2:34 PM", date: "Aug 8", system: true },
      { id: "m3", sender: "system", text: "Conversation assigned to you", time: "Just now", date: "Today", system: true },
    ],
    contact: {
      name: "test test",
      avatar: "",
      phone: "+13853901421",
      email: "",
      company: "",
      title: "",
      favorite: false,
      favoriteIceCream: "--",
    },
  },
  {
    id: "2",
    name: "(385) 300-8696",
    number: "+1 385-300-8696",
    avatar: "",
    lastMessage: "Hello?",
    lastMessageTime: "Aug 1",
    group: "This month",
    unread: false,
    team: [],
    messages: [
      { id: "m1", sender: "(385) 300-8696", text: "Hello?", time: "10:00 AM", date: "Aug 1" },
    ],
    contact: null,
  },
  {
    id: "3",
    name: "+1 514-699-1766",
    number: "+1 514-699-1766",
    avatar: "",
    lastMessage: "",
    lastMessageTime: "Aug 12, 2024",
    group: "Today",
    unread: false,
    team: [],
    messages: [],
    contact: null,
  },
  {
    id: "4",
    name: "+1 450-912-8439",
    number: "+1 450-912-8439",
    avatar: "",
    lastMessage: "Salut",
    lastMessageTime: "Jul 30",
    group: "Last month",
    unread: false,
    team: [],
    messages: [
      { id: "m1", sender: "+1 450-912-8439", text: "Salut", time: "9:00 AM", date: "Jul 30" },
    ],
    contact: null,
  },
  {
    id: "5",
    name: "(385) 273-1098",
    number: "+1 385-273-1098",
    avatar: "",
    lastMessage: "Instant response May,29,2025",
    lastMessageTime: "Jul 30",
    group: "Last month",
    unread: false,
    team: [],
    messages: [],
    contact: null,
  },
  // ... more mock conversations
];

// Group conversations by group label
function groupConversations(conversations) {
  const groups = {};
  for (const c of conversations) {
    if (!groups[c.group]) groups[c.group] = [];
    groups[c.group].push(c);
  }
  return groups;
}

// Avatar fallback
function Avatar({ name, size = 32 }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      className="flex items-center justify-center rounded-full bg-gray-200 text-gray-700 font-bold"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.45,
        fontFamily: "sans-serif",
        userSelect: "none",
      }}
    >
      {initials}
    </span>
  );
}

// Contact panel
function ContactPanel({ contact, onClose }) {
  if (!contact) return null;
  return (
    <aside className="w-[320px] min-w-[260px] max-w-[340px] bg-white border-l border-gray-200 flex flex-col h-full">
      <div className="flex items-center justify-between px-6 pt-6 pb-2">
        <div className="flex items-center gap-3">
          <Avatar name={contact.name} size={48} />
          <div>
            <div className="font-bold text-lg">{contact.name}</div>
            <div className="text-xs text-gray-500">{contact.phone}</div>
          </div>
        </div>
        <button className="p-1 rounded hover:bg-gray-100" onClick={onClose}>
          <X className="w-5 h-5 text-gray-500" />
        </button>
      </div>
      <div className="px-6 pb-2">
        <button className="text-xs text-blue-700 underline mb-2">Unlink contact</button>
        <div className="text-xs text-gray-500 mb-2">Not the right person?</div>
      </div>
      <div className="border-t border-gray-200" />
      <div className="px-6 py-4 flex-1 overflow-y-auto">
        <div className="mb-4">
          <div className="text-xs text-gray-500 mb-1">Contact information</div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs bg-gray-100 text-gray-700 rounded px-2 py-0.5">Shared contact</span>
            <Star className="w-4 h-4 text-gray-300" />
          </div>
          <div className="flex items-center gap-2 mb-1">
            <User className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-900">{contact.name}</span>
          </div>
          <div className="flex items-center gap-2 mb-1">
            <Mail className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-900">{contact.email || <span className="text-gray-400">Email address</span>}</span>
          </div>
          <div className="flex items-center gap-2 mb-1">
            <Phone className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-green-700">{contact.phone}</span>
            <span className="ml-2 text-xs bg-gray-100 text-gray-700 rounded px-2 py-0.5">Default</span>
          </div>
          <div className="flex items-center gap-2 mb-1">
            <UserCircle2 className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-900">{contact.company || <span className="text-gray-400">Company</span>}</span>
          </div>
          <div className="flex items-center gap-2 mb-1">
            <UserCircle2 className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-900">{contact.title || <span className="text-gray-400">Title/Role</span>}</span>
          </div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-4 h-4 flex items-center justify-center">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="#9ca3af" strokeWidth="2" /></svg>
            </span>
            <span className="text-sm text-gray-900">Favorite Ice Cream</span>
          </div>
          <div className="text-sm text-gray-500 mb-2 ml-6">{contact.favoriteIceCream}</div>
        </div>
        <button className="w-full flex items-center justify-center gap-2 border border-gray-300 rounded px-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-100">
          <User className="w-5 h-5 mr-1" />
          Edit contact
        </button>
      </div>
    </aside>
  );
}

// Conversation detail panel
function ConversationDetail({ conversation, onCloseContact }) {
  if (!conversation) {
    // Empty state
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-[#f7f7f7] h-full">
        <MessageSquare className="w-12 h-12 text-green-700 mb-4" />
        <div className="text-lg text-gray-700">Select a conversation to read.</div>
      </div>
    );
  }
  return (
    <div className="flex-1 flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-8 pt-6 pb-2 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <Avatar name={conversation.name} size={40} />
          <div>
            <div className="font-bold text-lg">{conversation.name}</div>
            <div className="text-xs text-gray-500">{conversation.number}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-1 rounded hover:bg-gray-100">
            <MoreVertical className="w-5 h-5 text-gray-500" />
          </button>
          <button className="p-1 rounded hover:bg-gray-100">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
      </div>
      {/* Conversation body */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="font-bold text-2xl mb-2">{conversation.name}</div>
        <div className="text-base text-gray-700 mb-6">
          This is the start of messages between <b>{conversation.name}</b> and <b>{conversation.number}</b> 👋
        </div>
        {/* Timeline */}
        <div className="mb-6">
          {conversation.messages.map((msg, idx) => (
            <div key={msg.id} className="mb-4">
              {msg.system ? (
                <div className="text-xs text-gray-500 text-center">{msg.text} <span className="ml-2 text-gray-400">{msg.time}</span></div>
              ) : (
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Avatar name={msg.sender} size={28} />
                    <span className="font-semibold text-gray-900">{msg.sender}</span>
                    <span className="text-xs text-gray-500">{msg.time}</span>
                  </div>
                  <div className="ml-10 bg-gray-100 rounded-lg px-4 py-2 text-base text-gray-900 inline-block">{msg.text}</div>
                </div>
              )}
            </div>
          ))}
        </div>
        {/* Reply bar */}
        <div className="border-t border-gray-200 pt-4 mt-8">
          <div className="text-xs text-gray-500 mb-2">Replying from <span className="font-mono">{conversation.number}</span></div>
          <div className="flex items-center gap-2">
            <input
              className="flex-1 border border-gray-300 rounded px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
              placeholder={`Send message to ${conversation.number}`}
            />
            <button className="p-2 rounded hover:bg-gray-100">
              <Paperclip className="w-5 h-5 text-gray-500" />
            </button>
            <button className="p-2 rounded hover:bg-gray-100">
              <Smile className="w-5 h-5 text-gray-500" />
            </button>
            <button className="p-2 rounded bg-green-700 hover:bg-green-800 text-white">
              <Send className="w-5 h-5" />
            </button>
          </div>
          <div className="text-xs text-gray-400 mt-1">Enter to send. <b>Shift+Enter</b> for a new line.</div>
        </div>
      </div>
      {/* Contact panel (right) */}
      {conversation.contact && (
        <ContactPanel contact={conversation.contact} onClose={onCloseContact} />
      )}
    </div>
  );
}

// Conversation list panel
function ConversationList({ conversations, selectedId, onSelect }) {
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortDesc, setSortDesc] = useState(true);

  const groups = groupConversations(conversations);

  return (
    <div className="w-[340px] min-w-[280px] max-w-[400px] bg-white border-r border-gray-200 flex flex-col h-full">
      {/* Filters */}
      <div className="flex items-center gap-2 px-6 pt-6 pb-2 sticky top-0 bg-white z-10">
        <button className="flex items-center gap-1 text-sm font-medium border border-gray-300 rounded-full px-3 py-1 bg-white">
          All <ChevronDown className="w-4 h-4 ml-1" />
        </button>
        <button className="flex items-center gap-1 text-sm font-medium border border-gray-300 rounded-full px-3 py-1 bg-white">
          Team members <ChevronDown className="w-4 h-4 ml-1" />
        </button>
        <button className="flex items-center gap-1 text-sm font-medium border border-gray-300 rounded-full px-3 py-1 bg-white">
          Inbox <ChevronDown className="w-4 h-4 ml-1" />
        </button>
        <button
          className="flex items-center gap-1 text-sm font-medium border border-gray-300 rounded-full px-3 py-1 bg-white"
          onClick={() => setFilterOpen((v) => !v)}
        >
          <Filter className="w-4 h-4" /> Filter
        </button>
        <div className="flex-1" />
        <button
          className="flex items-center gap-1 text-sm font-medium text-gray-700"
          onClick={() => setSortDesc((v) => !v)}
        >
          Newest {sortDesc ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>
      </div>
      {/* Conversation list */}
      <div className="flex-1 overflow-y-auto px-2 pb-2">
        {Object.entries(groups).map(([group, items]) => (
          <div key={group} className="mb-2">
            <div className="text-xs text-gray-500 font-semibold px-4 pt-4 pb-2">{group}</div>
            <div className="flex flex-col gap-2">
              {items.map((c) => (
                <button
                  key={c.id}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg border-l-4 ${
                    selectedId === c.id
                      ? "bg-[#eaf4ef] border-green-700"
                      : "bg-white border-transparent hover:bg-gray-100"
                  } transition-colors`}
                  onClick={() => onSelect(c.id)}
                  style={{ minHeight: 56 }}
                >
                  <Avatar name={c.name} size={32} />
                  <div className="flex-1 min-w-0 text-left">
                    <div className="font-semibold text-base text-black truncate">{c.name}</div>
                    <div className="text-sm text-gray-700 truncate">{c.lastMessage}</div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-xs text-gray-500">{c.lastMessageTime}</span>
                    {c.team && c.team.length > 0 && (
                      <div className="flex -space-x-2">
                        {c.team.map((t, i) => (
                          <span key={i} className="inline-flex items-center justify-center rounded-full bg-gray-200 text-gray-700 font-bold border-2 border-white" style={{ width: 20, height: 20, fontSize: 11 }}>{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Main layout
export function InboxConversationLayout({
  conversations = MOCK_CONVERSATIONS,
  initialSelectedId = null,
}) {
  const [selectedId, setSelectedId] = useState(initialSelectedId);
  const [showContactPanel, setShowContactPanel] = useState(true);

  const selectedConversation = conversations.find((c) => c.id === selectedId);

  return (
    <div className="flex h-full min-h-0 w-full bg-[#f7f7f7]">
      <ConversationList
        conversations={conversations}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
      <div className="flex-1 min-w-0 flex flex-col h-full">
        <ConversationDetail
          conversation={selectedConversation}
          onCloseContact={() => setShowContactPanel(false)}
        />
      </div>
      {/* Contact panel is rendered inside ConversationDetail for selected conversation */}
    </div>
  );
}