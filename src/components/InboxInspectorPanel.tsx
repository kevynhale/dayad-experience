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
        minWidth: 18,
        height: 18,
        fontSize: 11,
        background: "#f3f4f6",
        color: "#6b7280",
        padding: "0 6px",
        lineHeight: "18px",
        border: "none",
        fontWeight: 600,
      }}
      aria-label={`${count} unread`}
    >
      {count}
    </span>
  );
}

// Reduced padding and font size for menu items
const ITEM_FONT_SIZE = 13;
const ITEM_FONT_WEIGHT = 500;
const ITEM_VERTICAL_PADDING = 3; // px, for compactness
const CARET_WIDTH = 20; // px, width for chevron placeholder

// Icon box for main menu items
const ICON_BOX_STYLE = {
  width: 22,
  height: 22,
  background: "rgba(27,135,86,.1)",
  borderRadius: 5,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginRight: 8,
  flexShrink: 0,
};

export function InboxInspectorPanel() {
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

  // Helper: chevron placeholder for alignment
  function ChevronPlaceholder() {
    return <span style={{ display: "inline-block", width: CARET_WIDTH, minWidth: CARET_WIDTH, height: 1 }} />;
  }

  // Helper: menu row with icon, label, and optional chevron
  function MenuRow({
    icon,
    label,
    onClick,
    open,
    hasChevron,
    children,
    unread,
    isExpandable,
  }: {
    icon: React.ReactNode;
    label: string;
    onClick?: () => void;
    open?: boolean;
    hasChevron?: boolean;
    children?: React.ReactNode;
    unread?: number;
    isExpandable?: boolean;
  }) {
    return (
      <div>
        <div
          className="flex items-center w-full px-3 cursor-pointer hover:bg-gray-100 rounded transition select-none"
          style={{
            minHeight: 0,
            paddingTop: ITEM_VERTICAL_PADDING,
            paddingBottom: ITEM_VERTICAL_PADDING,
            fontWeight: ITEM_FONT_WEIGHT,
            fontSize: ITEM_FONT_SIZE,
            textAlign: "left",
            userSelect: "none",
          }}
          tabIndex={0}
          onClick={onClick}
          aria-expanded={isExpandable ? open : undefined}
          role={isExpandable ? "button" : undefined}
        >
          <span style={ICON_BOX_STYLE}>{icon}</span>
          <span className="flex-1 text-gray-900" style={{ fontSize: ITEM_FONT_SIZE, fontWeight: ITEM_FONT_WEIGHT, display: "flex", alignItems: "center" }}>
            {label}
            {hasChevron ? (
              <span className="ml-2 flex items-center" style={{ width: CARET_WIDTH, minWidth: CARET_WIDTH, justifyContent: "flex-end" }}>
                {open ? (
                  <ChevronDown className="w-4 h-4 text-gray-700" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-700" />
                )}
              </span>
            ) : (
              <ChevronPlaceholder />
            )}
          </span>
          {typeof unread === "number" && <UnreadBadge count={unread} />}
        </div>
        {open && children}
      </div>
    );
  }

  // Children of All inboxes: smaller, gray icons, no background
  function AllInboxesChildren() {
    return (
      <div className="pl-7 pr-2">
        {inboxes.map((item) => (
          <div
            key={item.label}
            className="flex items-center cursor-pointer rounded hover:bg-gray-100 transition"
            style={{
              fontSize: 12,
              fontWeight: 400,
              minHeight: 0,
              paddingTop: 2,
              paddingBottom: 2,
              userSelect: "none",
            }}
            tabIndex={0}
          >
            <span
              className="flex items-center justify-center"
              style={{
                width: 16,
                height: 16,
                marginRight: 7,
                flexShrink: 0,
              }}
            >
              <item.icon className="w-3.5 h-3.5 text-gray-400" color="#6b7280" strokeWidth={2} />
            </span>
            <span className="flex-1 text-gray-700" style={{ fontSize: 12 }}>{item.label}</span>
            <ChevronPlaceholder />
            <UnreadBadge count={item.unread} />
          </div>
        ))}
      </div>
    );
  }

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
      <div className="flex items-center justify-between px-3 pt-5 pb-1">
        <h2 className="font-bold text-base">Inbox</h2>
        <button
          className="p-1 rounded hover:bg-gray-100"
          aria-label="Settings"
          type="button"
        >
          <Settings className="w-4 h-4 text-gray-700" />
        </button>
      </div>
      {/* New message button */}
      <div className="px-3 mb-2">
        <button
          className="flex items-center justify-center w-full bg-black text-white font-semibold rounded-md py-1.5 text-sm hover:bg-gray-900 transition"
          type="button"
        >
          <Plus className="w-4 h-4 mr-2" />
          New message
          <ChevronDown className="w-4 h-4 ml-auto" />
        </button>
      </div>
      {/* All inboxes section */}
      <MenuRow
        icon={<InboxIcon className="w-4 h-4" color="#1b8756" />}
        label="All inboxes"
        onClick={() => setAllInboxesOpen((v) => !v)}
        open={allInboxesOpen}
        hasChevron
        isExpandable
      >
        {allInboxesOpen && <AllInboxesChildren />}
      </MenuRow>
      {/* Closed conversations */}
      <MenuRow
        icon={<CheckCircle2 className="w-4 h-4" color="#1b8756" />}
        label="Closed conversations"
      />
      <div className="border-t border-gray-200 my-2" />
      {/* Campaigns */}
      <MenuRow
        icon={<MessageCircle className="w-4 h-4" color="#1b8756" />}
        label="Campaigns"
      />
      <div className="border-t border-gray-200 my-2" />
      {/* Direct chats */}
      <MenuRow
        icon={<Users className="w-4 h-4" color="#1b8756" />}
        label="Direct chats"
      />
      {/* Team chats */}
      <MenuRow
        icon={<Users2 className="w-4 h-4" color="#1b8756" />}
        label="Team chats"
      />
      {/* Favorites */}
      <MenuRow
        icon={<Star className="w-4 h-4" color="#1b8756" />}
        label="Favorites"
        onClick={() => setFavoritesOpen((v) => !v)}
        open={favoritesOpen}
        hasChevron
        isExpandable
      >
        {favoritesOpen && (
          <div className="flex flex-col items-center text-center text-gray-400 py-3">
            <Users className="w-7 h-7 mb-2" color="#1b8756" />
            <span className="text-sm">Your favorite contacts will appear here</span>
          </div>
        )}
      </MenuRow>
      {/* Spacer */}
      <div className="flex-1" />
      {/* Footer: Version */}
      <div className="px-3 py-2 text-xs text-gray-400 text-center border-t border-gray-200">
        Inbox v0.668.2
      </div>
    </aside>
  );
}