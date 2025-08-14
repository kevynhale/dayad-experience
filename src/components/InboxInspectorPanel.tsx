import React, { useState } from "react";
import {
  Settings,
  Plus,
  ChevronDown,
  ChevronRight,
  Users,
  User,
  Mail,
  MessageSquare,
  Folder,
  Inbox as InboxIcon,
  Star,
  CheckCircle2,
  MessageCircle,
  UserSquare2,
  Users2,
} from "lucide-react";

function UnreadBadge({ count }: { count: number }) {
  if (!count) return null;
  return (
    <span
      className="ml-2 flex items-center justify-center rounded-full font-semibold"
      style={{
        minWidth: 22,
        height: 22,
        fontSize: 13,
        background: "#f3f4f6",
        color: "#6b7280",
        padding: "0 8px",
        lineHeight: "22px",
        border: "none",
        fontWeight: 600,
      }}
      aria-label={`${count} unread`}
    >
      {count}
    </span>
  );
}

const ICON_BOX_STYLE = {
  width: 25,
  height: 25,
  background: "#e6f4ed",
  borderRadius: 6,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginRight: 10,
};

export function InboxInspectorPanel() {
  const [allInboxesOpen, setAllInboxesOpen] = useState(true);
  const [favoritesOpen, setFavoritesOpen] = useState(true);

  // Demo unread counts
  const inboxes = [
    {
      label: "Unassigned",
      icon: <UserSquare2 className="w-4 h-4 text-[#1b8756]" />,
      unread: 0,
    },
    {
      label: "Assigned to me",
      icon: <User className="w-4 h-4 text-[#1b8756]" />,
      unread: 0,
    },
    {
      label: "Assigned to others",
      icon: <Users2 className="w-4 h-4 text-[#1b8756]" />,
      unread: 0,
    },
    {
      label: "My unreads",
      icon: <Mail className="w-4 h-4 text-[#1b8756]" />,
      unread: 9,
    },
    {
      label: "Campaigns Chat Queue",
      icon: <MessageSquare className="w-4 h-4 text-[#1b8756]" />,
      unread: 3,
    },
    {
      label: "Email Inbox",
      icon: <InboxIcon className="w-4 h-4 text-[#1b8756]" />,
      unread: 2,
    },
    {
      label: "Héli Chat Queue OLD",
      icon: <Folder className="w-4 h-4 text-[#1b8756]" />,
      unread: 4,
    },
  ];

  return (
    <aside
      className="flex flex-col h-full"
      style={{
        width: "100%",
        maxWidth: 270,
        minWidth: 0,
        borderRight: "1px solid #e5e7eb",
        boxSizing: "border-box",
        background: "#f7f7f7",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-6 pb-2">
        <h2 className="font-bold text-lg">Inbox</h2>
        <button
          className="p-1 rounded hover:bg-gray-100"
          aria-label="Settings"
          type="button"
        >
          <Settings className="w-5 h-5 text-gray-700" />
        </button>
      </div>
      {/* New message button */}
      <div className="px-4 mb-3">
        <button
          className="flex items-center justify-center w-full bg-black text-white font-semibold rounded-md py-2 text-base hover:bg-gray-900 transition"
          type="button"
        >
          <Plus className="w-5 h-5 mr-2" />
          New message
          <ChevronDown className="w-4 h-4 ml-auto" />
        </button>
      </div>
      {/* All inboxes section */}
      <div>
        <div
          className="flex items-center w-full px-4 py-2 text-base font-semibold text-black bg-transparent border-0 focus:outline-none cursor-pointer hover:bg-gray-100 rounded transition"
          style={{ minHeight: 36, fontWeight: 600, fontSize: 15, textAlign: "left" }}
          tabIndex={0}
          onClick={() => setAllInboxesOpen((v) => !v)}
          aria-expanded={allInboxesOpen}
          role="button"
        >
          <span style={ICON_BOX_STYLE}>
            <InboxIcon className="w-4 h-4 text-[#1b8756]" />
          </span>
          <span className="flex-1 text-gray-900">All inboxes</span>
          {allInboxesOpen ? (
            <ChevronDown className="w-5 h-5 text-gray-700" />
          ) : (
            <ChevronRight className="w-5 h-5 text-gray-700" />
          )}
        </div>
        {allInboxesOpen && (
          <div className="pl-10 pr-2">
            {inboxes.map((item) => (
              <div
                key={item.label}
                className="flex items-center py-1.5 cursor-pointer rounded hover:bg-gray-100 transition"
                style={{ fontSize: 15, fontWeight: 500 }}
                tabIndex={0}
              >
                <span style={ICON_BOX_STYLE}>{item.icon}</span>
                <span className="flex-1 text-gray-900">{item.label}</span>
                <UnreadBadge count={item.unread} />
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Closed conversations */}
      <div className="px-4 py-2">
        <div className="flex items-center gap-2 text-base font-medium text-gray-900 cursor-pointer hover:bg-gray-100 rounded px-2 py-1 transition" style={{ fontSize: 15 }}>
          <span style={ICON_BOX_STYLE}>
            <CheckCircle2 className="w-4 h-4 text-[#1b8756]" />
          </span>
          Closed conversations
        </div>
      </div>
      <div className="border-t border-gray-200 my-2" />
      {/* Campaigns */}
      <div className="px-4 py-2">
        <div className="flex items-center gap-2 text-base font-medium text-gray-900 cursor-pointer hover:bg-gray-100 rounded px-2 py-1 transition" style={{ fontSize: 15 }}>
          <span style={ICON_BOX_STYLE}>
            <MessageCircle className="w-4 h-4 text-[#1b8756]" />
          </span>
          Campaigns
        </div>
      </div>
      <div className="border-t border-gray-200 my-2" />
      {/* Direct chats */}
      <div className="px-4 py-2">
        <div className="flex items-center gap-2 text-base font-medium text-gray-900 cursor-pointer hover:bg-gray-100 rounded px-2 py-1 transition" style={{ fontSize: 15 }}>
          <span style={ICON_BOX_STYLE}>
            <Users className="w-4 h-4 text-[#1b8756]" />
          </span>
          Direct chats
        </div>
      </div>
      {/* Team chats */}
      <div className="px-4 py-2">
        <div className="flex items-center gap-2 text-base font-medium text-gray-900 cursor-pointer hover:bg-gray-100 rounded px-2 py-1 transition" style={{ fontSize: 15 }}>
          <span style={ICON_BOX_STYLE}>
            <Users2 className="w-4 h-4 text-[#1b8756]" />
          </span>
          Team chats
        </div>
      </div>
      {/* Favorites */}
      <div className="px-0 pt-2 pb-2">
        <button
          className="flex items-center gap-2 w-full px-4 py-0 bg-transparent border-0 focus:outline-none"
          style={{
            minHeight: 33,
            fontWeight: 700,
            fontSize: 15,
            textAlign: "left",
            cursor: "pointer",
            background: "none",
          }}
          onClick={() => setFavoritesOpen((v) => !v)}
          aria-expanded={favoritesOpen}
          type="button"
        >
          <span style={ICON_BOX_STYLE}>
            <Star className="w-4 h-4 text-[#1b8756]" />
          </span>
          Favorites
          <span className="ml-auto">
            {favoritesOpen ? (
              <ChevronDown className="w-5 h-5 text-gray-700" />
            ) : (
              <ChevronRight className="w-5 h-5 text-gray-700" />
            )}
          </span>
        </button>
        {favoritesOpen && (
          <div className="flex flex-col items-center text-center text-gray-400 py-4">
            <Users className="w-10 h-10 mb-2" />
            <span className="text-base">Your favorite contacts will appear here</span>
          </div>
        )}
      </div>
      {/* Spacer */}
      <div className="flex-1" />
      {/* Footer: Version */}
      <div className="px-4 py-3 text-xs text-gray-400 text-center border-t border-gray-200">
        Inbox v0.668.2
      </div>
    </aside>
  );
}