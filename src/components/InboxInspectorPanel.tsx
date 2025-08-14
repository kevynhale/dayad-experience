import React, { useState } from "react";
import {
  Settings,
  Plus,
  ChevronDown,
  ChevronUp,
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
import { useNavigate, useLocation } from "react-router-dom";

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

const DARK_GREEN = "#1b8756";
const DARKER_GREEN = "#176e47";
const LIGHT_GREEN = "rgba(27,135,86,.1)";
const WHITE = "#fff";
const GRAY_BG = "#f7f7f7";
const ICON_BOX_STYLE = {
  width: 25,
  height: 25,
  background: LIGHT_GREEN,
  borderRadius: 6,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginRight: 10,
  flexShrink: 0,
};
const ITEM_FONT_SIZE = 15;
const ITEM_FONT_WEIGHT = 500;
const ITEM_VERTICAL_PADDING = 6; // px, for compactness
const CARET_WIDTH = 24; // px, width for chevron placeholder

// We'll split the parent items for divider placement
const PARENT_ITEMS_TOP = [
  {
    key: "all-inboxes",
    label: "All inboxes",
    icon: <InboxIcon className="w-4 h-4" color={DARK_GREEN} />,
    hasChevron: true,
    to: "/app/inbox/all-inboxes",
  },
  {
    key: "closed-conversations",
    label: "Closed conversations",
    icon: <CheckCircle2 className="w-4 h-4" color={DARK_GREEN} />,
    to: "/app/inbox/closed-conversations",
  },
];
const PARENT_ITEMS_MIDDLE = [
  {
    key: "campaigns",
    label: "Campaigns",
    icon: <MessageCircle className="w-4 h-4" color={DARK_GREEN} />,
    to: "/app/inbox/campaigns",
  },
];
const PARENT_ITEMS_BOTTOM = [
  {
    key: "direct-chats",
    label: "Direct chats",
    icon: <Users className="w-4 h-4" color={DARK_GREEN} />,
    to: "/app/inbox/direct-chats",
  },
  {
    key: "team-chats",
    label: "Team chats",
    icon: <Users2 className="w-4 h-4" color={DARK_GREEN} />,
    to: "/app/inbox/team-chats",
  },
];

export function InboxInspectorPanel() {
  const [allInboxesOpen, setAllInboxesOpen] = useState(true);
  const [allInboxesHover, setAllInboxesHover] = useState(false);
  const [caretHover, setCaretHover] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  // Demo unread counts
  const inboxes = [
    {
      label: "Unassigned",
      icon: <UserSquare2 className="w-3.5 h-3.5" color="#222" />,
      unread: 0,
    },
    {
      label: "Assigned to me",
      icon: <User className="w-3.5 h-3.5" color="#222" />,
      unread: 0,
    },
    {
      label: "Assigned to others",
      icon: <Users2 className="w-3.5 h-3.5" color="#222" />,
      unread: 0,
    },
    {
      label: "My unreads",
      icon: <Mail className="w-3.5 h-3.5" color="#222" />,
      unread: 9,
    },
    {
      label: "Campaigns Chat Queue",
      icon: <MessageSquare className="w-3.5 h-3.5" color="#222" />,
      unread: 3,
    },
    {
      label: "Email Inbox",
      icon: <InboxIcon className="w-3.5 h-3.5" color="#222" />,
      unread: 2,
    },
    {
      label: "Héli Chat Queue OLD",
      icon: <Folder className="w-3.5 h-3.5" color="#222" />,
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
    selected,
    caretButton,
    rowStyle,
    onRowMouseEnter,
    onRowMouseLeave,
  }: {
    icon: React.ReactNode;
    label: string;
    onClick?: () => void;
    open?: boolean;
    hasChevron?: boolean;
    children?: React.ReactNode;
    unread?: number;
    isExpandable?: boolean;
    selected?: boolean;
    caretButton?: React.ReactNode;
    rowStyle?: React.CSSProperties;
    onRowMouseEnter?: () => void;
    onRowMouseLeave?: () => void;
  }) {
    const iconBoxStyle = {
      ...ICON_BOX_STYLE,
      background: selected ? WHITE : LIGHT_GREEN,
      transition: "background 0.15s",
    };
    return (
      <div>
        <div
          className={`flex items-center w-full px-4 cursor-pointer transition select-none ${
            selected
              ? ""
              : "hover:bg-gray-100"
          }`}
          style={{
            minHeight: 0,
            paddingTop: ITEM_VERTICAL_PADDING,
            paddingBottom: ITEM_VERTICAL_PADDING,
            fontWeight: ITEM_FONT_WEIGHT,
            fontSize: ITEM_FONT_SIZE,
            textAlign: "left",
            userSelect: "none",
            background: selected ? DARK_GREEN : rowStyle?.background ?? GRAY_BG,
            color: selected ? "#fff" : "#222",
            borderRadius: selected ? 0 : 8,
            ...rowStyle,
          }}
          tabIndex={0}
          onClick={onClick}
          aria-expanded={isExpandable ? open : undefined}
          role={isExpandable ? "button" : undefined}
          onMouseEnter={onRowMouseEnter}
          onMouseLeave={onRowMouseLeave}
        >
          <span style={iconBoxStyle}>
            {React.cloneElement(icon as React.ReactElement, {
              color: DARK_GREEN,
              style: { color: DARK_GREEN },
            })}
          </span>
          <span
            className="flex-1"
            style={{
              fontSize: ITEM_FONT_SIZE,
              fontWeight: ITEM_FONT_WEIGHT,
              display: "flex",
              alignItems: "center",
              color: selected ? "#fff" : "#222",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {label}
          </span>
          {/* Caret button floats right */}
          {caretButton ? caretButton : hasChevron ? <ChevronPlaceholder /> : null}
          {typeof unread === "number" && <UnreadBadge count={unread} />}
        </div>
        {open && children}
      </div>
    );
  }

  // Determine which parent is selected based on the current route
  function getSelectedParentKey() {
    const allItems = [...PARENT_ITEMS_TOP, ...PARENT_ITEMS_MIDDLE, ...PARENT_ITEMS_BOTTOM];
    for (const item of allItems) {
      if (item.to && location.pathname.startsWith(item.to)) {
        return item.key;
      }
    }
    // Default to all-inboxes if no match
    return "all-inboxes";
  }
  const selectedParent = getSelectedParentKey();

  // Custom caret button for All inboxes
  function AllInboxesCaretButton() {
    return (
      <button
        type="button"
        aria-label={allInboxesOpen ? "Collapse" : "Expand"}
        onClick={e => {
          e.stopPropagation();
          setAllInboxesOpen(v => !v);
        }}
        onMouseEnter={() => setCaretHover(true)}
        onMouseLeave={() => setCaretHover(false)}
        className="ml-2 flex items-center justify-center"
        style={{
          width: 32,
          height: 32,
          borderRadius: 6,
          background: caretHover ? DARKER_GREEN : DARK_GREEN,
          border: "none",
          outline: "none",
          transition: "background 0.15s",
          cursor: "pointer",
          boxShadow: "none",
        }}
        tabIndex={0}
      >
        {allInboxesOpen ? (
          <ChevronUp className="w-5 h-5 text-white" />
        ) : (
          <ChevronDown className="w-5 h-5 text-white" />
        )}
      </button>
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
        background: GRAY_BG,
      }}
    >
      {/* Header and new message button with tight padding */}
      <div className="px-4 pt-6 pb-0 flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-lg">Inbox</h2>
          <button
            className="p-1 rounded hover:bg-gray-100"
            aria-label="Settings"
            type="button"
          >
            <Settings className="w-5 h-5 text-gray-700" />
          </button>
        </div>
        <div className="pl-0 pr-0 pt-1 pb-0">
          <button
            className="flex items-center justify-center w-full bg-black text-white font-semibold rounded-md"
            style={{
              minWidth: 0,
              height: 32,
              fontSize: 13,
              gap: 4,
              lineHeight: 1.1,
              borderRadius: 5,
              paddingLeft: 0,
              paddingRight: 0,
              marginBottom: 0,
              marginTop: 0,
              boxShadow: "none",
              transition: "background 0.15s",
            }}
            type="button"
          >
            <Plus className="w-6 h-6 mr-2" />
            <span>New message</span>
          </button>
        </div>
      </div>
      <div className="mb-7" />
      {/* Top parent items */}
      {PARENT_ITEMS_TOP.map((item) => {
        if (item.key === "all-inboxes") {
          const isSelected = selectedParent === item.key;
          return (
            <MenuRow
              key={item.key}
              icon={item.icon}
              label={item.label}
              hasChevron={false}
              open={allInboxesOpen}
              isExpandable
              selected={isSelected}
              to={item.to}
              onClick={e => {
                // Navigate to the route
                if (item.to) navigate(item.to);
              }}
              caretButton={<AllInboxesCaretButton />}
              rowStyle={{
                background: isSelected ? DARK_GREEN : GRAY_BG,
                color: isSelected ? "#fff" : "#222",
                fontWeight: 600,
                position: "relative",
              }}
              onRowMouseEnter={() => setAllInboxesHover(true)}
              onRowMouseLeave={() => setAllInboxesHover(false)}
            >
              {allInboxesOpen && (
                <div className="pl-10 pr-2" style={{ background: GRAY_BG }}>
                  {inboxes.map((child) => (
                    <div
                      key={child.label}
                      className="flex items-center cursor-pointer rounded hover:bg-gray-100 transition"
                      style={{
                        fontSize: 14,
                        fontWeight: 400,
                        minHeight: 0,
                        paddingTop: 4,
                        paddingBottom: 4,
                        userSelect: "none",
                      }}
                      tabIndex={0}
                    >
                      {/* Small icon, no background, dark gray */}
                      <span
                        className="flex items-center justify-center mr-2"
                        style={{
                          width: 18,
                          height: 18,
                          minWidth: 18,
                          minHeight: 18,
                        }}
                      >
                        {child.icon}
                      </span>
                      {/* Single-line, ellipsis, no wrap */}
                      <span
                        className="flex-1 text-gray-900 truncate"
                        style={{
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          fontSize: 14,
                          fontWeight: 400,
                        }}
                        title={child.label}
                      >
                        {child.label}
                      </span>
                      <ChevronPlaceholder />
                      <UnreadBadge count={child.unread} />
                    </div>
                  ))}
                </div>
              )}
            </MenuRow>
          );
        }
        const isSelected = selectedParent === item.key;
        return (
          <MenuRow
            key={item.key}
            icon={item.icon}
            label={item.label}
            selected={isSelected}
            to={item.to}
            onClick={() => {
              if (item.to) navigate(item.to);
            }}
          />
        );
      })}
      {/* Divider between Closed conversations and Campaigns */}
      <div className="border-t border-gray-200 my-2" />
      {/* Middle parent item: Campaigns */}
      {PARENT_ITEMS_MIDDLE.map((item) => {
        const isSelected = selectedParent === item.key;
        return (
          <MenuRow
            key={item.key}
            icon={item.icon}
            label={item.label}
            selected={isSelected}
            to={item.to}
            onClick={() => {
              if (item.to) navigate(item.to);
            }}
          />
        );
      })}
      {/* Divider between Campaigns and Direct chats */}
      <div className="border-t border-gray-200 my-2" />
      {/* Bottom parent items: Direct chats, Team chats */}
      {PARENT_ITEMS_BOTTOM.map((item) => {
        const isSelected = selectedParent === item.key;
        return (
          <MenuRow
            key={item.key}
            icon={item.icon}
            label={item.label}
            selected={isSelected}
            to={item.to}
            onClick={() => {
              if (item.to) navigate(item.to);
            }}
          />
        );
      })}
      {/* Divider between Team chats and Favorites */}
      <div className="border-t border-gray-200 my-2" />
      {/* Favorites */}
      <MenuRow
        icon={<Star className="w-4 h-4" color={DARK_GREEN} />}
        label="Favorites"
        onClick={() => setFavoritesOpen((v) => !v)}
        open={favoritesOpen}
        hasChevron
        isExpandable
        selected={false}
      >
        {favoritesOpen && (
          <div className="flex flex-col items-center text-center text-gray-400 py-4">
            <Users className="w-10 h-10 mb-2" style={{ color: "rgba(0,0,0,.3)" }} />
            <span className="text-base">Your favorite contacts will appear here</span>
          </div>
        )}
      </MenuRow>
      {/* Spacer */}
      <div className="flex-1" />
      {/* Footer: Version */}
      <div className="px-4 py-3 text-xs text-gray-400 text-center border-t border-gray-200">
        Inbox v0.668.2
      </div>
    </aside>
  );
}