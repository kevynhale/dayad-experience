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

const DARK_GREEN = "#1b8756";
const LIGHT_GREEN = "rgba(27,135,86,.1)";
const WHITE = "#fff";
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

const PARENT_ITEMS = [
  {
    key: "all-inboxes",
    label: "All inboxes",
    icon: <InboxIcon className="w-4 h-4" color={DARK_GREEN} />,
    hasChevron: true,
  },
  {
    key: "closed-conversations",
    label: "Closed conversations",
    icon: <CheckCircle2 className="w-4 h-4" color={DARK_GREEN} />,
  },
  {
    key: "campaigns",
    label: "Campaigns",
    icon: <MessageCircle className="w-4 h-4" color={DARK_GREEN} />,
  },
  {
    key: "direct-chats",
    label: "Direct chats",
    icon: <Users className="w-4 h-4" color={DARK_GREEN} />,
  },
  {
    key: "team-chats",
    label: "Team chats",
    icon: <Users2 className="w-4 h-4" color={DARK_GREEN} />,
  },
];

export function InboxInspectorPanel() {
  const [allInboxesOpen, setAllInboxesOpen] = useState(true);
  const [favoritesOpen, setFavoritesOpen] = useState(true);
  const [selectedParent, setSelectedParent] = useState<string>("all-inboxes");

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

  // Handler for parent selection (replace with navigation as needed)
  function handleParentSelect(key: string) {
    setSelectedParent(key);
    // Placeholder: you can add navigation or page loading here
    // e.g. navigate(`/inbox/${key}`)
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
    onChevronClick,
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
    onChevronClick?: (e: React.MouseEvent) => void;
  }) {
    const iconBoxStyle = {
      ...ICON_BOX_STYLE,
      background: selected ? WHITE : LIGHT_GREEN,
      transition: "background 0.15s",
    };
    return (
      <div>
        <div
          className="flex items-center w-full px-4 cursor-pointer transition select-none"
          style={{
            minHeight: 0,
            paddingTop: ITEM_FONT_WEIGHT,
            paddingBottom: ITEM_FONT_WEIGHT,
            fontWeight: ITEM_FONT_WEIGHT,
            fontSize: ITEM_FONT_SIZE,
            textAlign: "left",
            userSelect: "none",
            background: selected ? DARK_GREEN : "transparent",
            color: selected ? "#fff" : "#222",
            borderRadius: selected ? 0 : 8,
          }}
          tabIndex={0}
          onClick={onClick}
          aria-expanded={isExpandable ? open : undefined}
          role={isExpandable ? "button" : undefined}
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
            {hasChevron ? (
              <span
                className="ml-2 flex items-center"
                style={{
                  width: CARET_WIDTH,
                  minWidth: CARET_WIDTH,
                  justifyContent: "flex-end",
                  color: selected ? "#fff" : "#222",
                }}
                onClick={onChevronClick}
                tabIndex={-1}
                role="button"
              >
                {open ? (
                  <ChevronDown className="w-5 h-5" />
                ) : (
                  <ChevronRight className="w-5 h-5" />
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

  // Render parent items with dividers only above and below "Campaigns"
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
      {/* Parent items with dividers only above and below Campaigns */}
      {PARENT_ITEMS.map((item, idx) => {
        // Divider above Campaigns
        if (item.key === "campaigns") {
          return (
            <React.Fragment key={item.key}>
              <div className="my-2 border-t border-gray-200" />
              <MenuRow
                icon={item.icon}
                label={item.label}
                hasChevron={item.hasChevron}
                open={undefined}
                isExpandable={false}
                selected={selectedParent === item.key}
                onClick={() => handleParentSelect(item.key)}
              />
              <div className="my-2 border-t border-gray-200" />
            </React.Fragment>
          );
        }
        // All inboxes (with chevron and children)
        if (item.key === "all-inboxes") {
          return (
            <MenuRow
              key={item.key}
              icon={item.icon}
              label={item.label}
              hasChevron={item.hasChevron}
              open={allInboxesOpen}
              isExpandable
              selected={selectedParent === item.key}
              onClick={() => {
                handleParentSelect(item.key);
                setAllInboxesOpen((v) => !v);
              }}
              onChevronClick={e => {
                e.stopPropagation();
                setAllInboxesOpen((v) => !v);
              }}
            >
              {allInboxesOpen && (
                <div className="pl-10 pr-2">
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
        // Other parent items
        return (
          <MenuRow
            key={item.key}
            icon={item.icon}
            label={item.label}
            selected={selectedParent === item.key}
            onClick={() => handleParentSelect(item.key)}
          />
        );
      })}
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