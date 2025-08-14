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

const ICON_BOX_SIZE = 25;
const ICON_BOX_BG = "#e6f4ed";
const ICON_BOX_ACTIVE_BG = "#fff";
const ICON_COLOR = "#1b8756";
const FONT_SIZE = 15;
const FONT_WEIGHT = 700;

export function InboxInspectorPanel() {
  // Collapsible state
  const [allInboxesOpen, setAllInboxesOpen] = useState(true);
  const [favoritesOpen, setFavoritesOpen] = useState(true);

  // Demo unread counts
  const inboxes = [
    {
      label: "Unassigned",
      icon: UserSquare2,
      unread: 0,
    },
    {
      label: "Assigned to me",
      icon: User,
      unread: 0,
    },
    {
      label: "Assigned to others",
      icon: Users2,
      unread: 0,
    },
    {
      label: "My unreads",
      icon: Mail,
      unread: 9,
    },
    {
      label: "Campaigns Chat Queue",
      icon: MessageSquare,
      unread: 3,
    },
    {
      label: "Email Inbox",
      icon: InboxIcon,
      unread: 2,
    },
    {
      label: "Héli Chat Queue OLD",
      icon: Folder,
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
        <button
          className="flex items-center w-full px-4 py-2 font-bold text-black bg-transparent border-0 focus:outline-none"
          style={{
            minHeight: 36,
            fontWeight: FONT_WEIGHT,
            fontSize: FONT_SIZE,
            textAlign: "left",
            cursor: "pointer",
          }}
          onClick={() => setAllInboxesOpen((v) => !v)}
          aria-expanded={allInboxesOpen}
          type="button"
        >
          {allInboxesOpen ? (
            <ChevronDown className="w-5 h-5 text-gray-700 mr-2" />
          ) : (
            <ChevronRight className="w-5 h-5 text-gray-700 mr-2" />
          )}
          <span
            className="flex items-center justify-center rounded"
            style={{
              width: ICON_BOX_SIZE,
              height: ICON_BOX_SIZE,
              background: ICON_BOX_BG,
              marginRight: 8,
              transition: "background 0.15s",
            }}
          >
            <InboxIcon className="w-4 h-4" color={ICON_COLOR} strokeWidth={2.2} />
          </span>
          <span style={{ fontSize: FONT_SIZE, fontWeight: FONT_WEIGHT }}>All inboxes</span>
        </button>
        {allInboxesOpen && (
          <div className="pl-10 pr-2">
            {inboxes.map((item) => (
              <div
                key={item.label}
                className="flex items-center py-1.5 cursor-pointer rounded hover:bg-gray-100 transition"
                style={{
                  fontSize: FONT_SIZE,
                  fontWeight: FONT_WEIGHT,
                  minHeight: 33,
                }}
                tabIndex={0}
              >
                <span
                  className="flex items-center justify-center rounded"
                  style={{
                    width: ICON_BOX_SIZE,
                    height: ICON_BOX_SIZE,
                    background: ICON_BOX_BG,
                    marginRight: 8,
                  }}
                >
                  <item.icon className="w-4 h-4" color={ICON_COLOR} strokeWidth={2.2} />
                </span>
                <span className="flex-1 text-gray-900" style={{ fontSize: FONT_SIZE, fontWeight: FONT_WEIGHT }}>
                  {item.label}
                </span>
                <UnreadBadge count={item.unread} />
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Closed conversations */}
      <div className="px-4 py-2">
        <div
          className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 rounded px-2 py-1 transition"
          style={{
            fontSize: FONT_SIZE,
            fontWeight: FONT_WEIGHT,
            minHeight: 33,
          }}
        >
          <span
            className="flex items-center justify-center rounded"
            style={{
              width: ICON_BOX_SIZE,
              height: ICON_BOX_SIZE,
              background: ICON_BOX_BG,
              marginRight: 8,
            }}
          >
            <CheckCircle2 className="w-4 h-4" color={ICON_COLOR} strokeWidth={2.2} />
          </span>
          <span>Closed conversations</span>
        </div>
      </div>
      <div className="border-t border-gray-200 my-2" />
      {/* Campaigns */}
      <div className="px-4 py-2">
        <div
          className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 rounded px-2 py-1 transition"
          style={{
            fontSize: FONT_SIZE,
            fontWeight: FONT_WEIGHT,
            minHeight: 33,
          }}
        >
          <span
            className="flex items-center justify-center rounded"
            style={{
              width: ICON_BOX_SIZE,
              height: ICON_BOX_SIZE,
              background: ICON_BOX_BG,
              marginRight: 8,
            }}
          >
            <MessageCircle className="w-4 h-4" color={ICON_COLOR} strokeWidth={2.2} />
          </span>
          <span>Campaigns</span>
        </div>
      </div>
      <div className="border-t border-gray-200 my-2" />
      {/* Direct chats */}
      <div className="px-4 py-2">
        <div
          className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 rounded px-2 py-1 transition"
          style={{
            fontSize: FONT_SIZE,
            fontWeight: FONT_WEIGHT,
            minHeight: 33,
          }}
        >
          <span
            className="flex items-center justify-center rounded"
            style={{
              width: ICON_BOX_SIZE,
              height: ICON_BOX_SIZE,
              background: ICON_BOX_BG,
              marginRight: 8,
            }}
          >
            <Users className="w-4 h-4" color={ICON_COLOR} strokeWidth={2.2} />
          </span>
          <span>Direct chats</span>
        </div>
      </div>
      {/* Team chats */}
      <div className="px-4 py-2">
        <div
          className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 rounded px-2 py-1 transition"
          style={{
            fontSize: FONT_SIZE,
            fontWeight: FONT_WEIGHT,
            minHeight: 33,
          }}
        >
          <span
            className="flex items-center justify-center rounded"
            style={{
              width: ICON_BOX_SIZE,
              height: ICON_BOX_SIZE,
              background: ICON_BOX_BG,
              marginRight: 8,
            }}
          >
            <Users2 className="w-4 h-4" color={ICON_COLOR} strokeWidth={2.2} />
          </span>
          <span>Team chats</span>
        </div>
      </div>
      {/* Favorites */}
      <div className="px-0 pt-2 pb-2">
        <button
          className="flex items-center gap-2 w-full px-4 py-0 bg-transparent border-0 focus:outline-none"
          style={{
            minHeight: 33,
            fontWeight: FONT_WEIGHT,
            fontSize: FONT_SIZE,
            textAlign: "left",
            cursor: "pointer",
            background: "none",
          }}
          onClick={() => setFavoritesOpen((v) => !v)}
          aria-expanded={favoritesOpen}
          type="button"
        >
          {favoritesOpen ? (
            <ChevronDown className="w-5 h-5 text-gray-700" />
          ) : (
            <ChevronRight className="w-5 h-5 text-gray-700" />
          )}
          <span
            className="flex items-center justify-center rounded"
            style={{
              width: ICON_BOX_SIZE,
              height: ICON_BOX_SIZE,
              background: ICON_BOX_BG,
              marginRight: 8,
            }}
          >
            <Star className="w-4 h-4" color={ICON_COLOR} strokeWidth={2.2} />
          </span>
          <span>Favorites</span>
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