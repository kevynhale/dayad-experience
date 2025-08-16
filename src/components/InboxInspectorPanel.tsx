import React, { useState, useRef, useLayoutEffect, useEffect } from "react";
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
  Megaphone,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useUser } from "@/context/UserContext";
import { useAccount } from "@/context/AccountContext";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { useCampaigns } from "@/context/CampaignContext";
import { useInboxFilter } from "@/context/InboxFilterContext";
import { generateConversations } from "@/data/conversationModel";
import { CampaignsIcon } from "./icons/CampaignsIcon";
import { useTranslation } from "react-i18next";

function UnreadBadge({ count }: { count: number }) {
  if (!count) return null;
  return (
    <span
      className={`ml-2 flex items-center justify-center rounded-full font-semibold`}
      style={{
        minWidth: 22,
        height: 22,
        fontSize: 13,
        background: "#fff",
        color: "#000",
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
const GRAY_BG_HOVER = "#ececec";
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

export function InboxInspectorPanel() {
  const { t } = useTranslation();
  const [allInboxesOpen, setAllInboxesOpen] = useState(true);
  const [allInboxesCaretHover, setAllInboxesCaretHover] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(true);
  const [favoritesCaretHover, setFavoritesCaretHover] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser } = useUser();
  const { data } = useAccount();
  const { campaigns, setCampaigns } = useCampaigns();
  const { resetFilters, setMyUnreadsFilter, setInbox, setTeam } = useInboxFilter();

  const allConversations = React.useMemo(() => {
    if (currentUser && data.inboxes && data.contacts) {
      return generateConversations(currentUser, data.inboxes, data.contacts);
    }
    return [];
  }, [currentUser, data.inboxes, data.contacts]);

  const myUnreadsCount = allConversations.filter(c =>
    c.unread && (!c.assignedUser || c.assignedUser.id === currentUser?.id)
  ).length;

  const PARENT_ITEMS_TOP = [
    {
      key: "all-inboxes",
      label: t('inboxApp.inspector.allInboxes'),
      icon: <InboxIcon className="w-4 h-4" color={DARK_GREEN} />,
      hasChevron: true,
      to: "/app/inbox/all-inboxes",
    },
    {
      key: "closed-conversations",
      label: t('inboxApp.inspector.closedConversations'),
      icon: <CheckCircle2 className="w-4 h-4" color={DARK_GREEN} />,
      to: "/app/inbox/closed-conversations",
    },
  ];
  const PARENT_ITEMS_MIDDLE = [
    {
      key: "campaigns",
      label: t('inboxApp.inspector.campaigns'),
      icon: <CampaignsIcon className="w-4 h-4" color={DARK_GREEN} />,
      to: "/app/inbox/campaigns",
    },
  ];
  const PARENT_ITEMS_BOTTOM = [
    {
      key: "direct-chats",
      label: t('inboxApp.inspector.directChats'),
      icon: <Users className="w-4 h-4" color={DARK_GREEN} />,
      to: "/app/inbox/direct-chats",
    },
    {
      key: "team-chats",
      label: t('inboxApp.inspector.teamChats'),
      icon: <Users2 className="w-4 h-4" color={DARK_GREEN} />,
      to: "/app/inbox/team-chats",
    },
  ];

  const staticFilters = [
    {
      key: "unassigned",
      label: t('inboxApp.inspector.unassigned'),
      icon: <UserSquare2 className="w-3.5 h-3.5" color="#222" />,
      action: () => {
        resetFilters();
        setTeam(['unassigned']);
      }
    },
    {
      key: "assigned-to-me",
      label: t('inboxApp.inspector.assignedToMe'),
      icon: <User className="w-3.5 h-3.5" color="#222" />,
      action: () => {
        resetFilters();
        if (currentUser) setTeam([currentUser.id.toString()]);
      }
    },
    {
      key: "assigned-to-others",
      label: t('inboxApp.inspector.assignedToOthers'),
      icon: <Users2 className="w-3.5 h-3.5" color="#222" />,
      action: () => {
        resetFilters();
        const otherTeamIds = data.users
          .filter((u: any) => u.id !== currentUser?.id)
          .map((u: any) => u.id.toString());
        setTeam(otherTeamIds);
      }
    },
    {
      key: "my-unreads",
      label: t('inboxApp.inspector.myUnreads'),
      icon: <Mail className="w-3.5 h-3.5" color="#222" />,
      unread: myUnreadsCount,
      action: setMyUnreadsFilter,
    },
  ];

  const userInboxes =
    currentUser && data.inboxes
      ? data.inboxes
          .filter((inbox: any) =>
            inbox.team.some((member: any) => member.id === currentUser.id)
          )
          .map((inbox: any) => ({
            key: `inbox-${inbox.id}`,
            label: inbox.name,
            icon: <InboxIcon className="w-3.5 h-3.5" color="#222" />,
            unread: allConversations.filter(c => c.inboxId === inbox.id && c.unread).length,
            action: () => {
              resetFilters();
              setInbox([inbox.id.toString()]);
            },
          }))
      : [];

  const displayedInboxes = [...staticFilters, ...userInboxes];

  function handleCreateCampaign() {
    const today = new Date();
    const formattedDate = `${today.getMonth() + 1}/${today.getDate()}/${today.getFullYear()}`;
    const newId = (Math.max(0, ...campaigns.map(c => Number(c.id) || 0)) + 1).toString();
    const newCampaign = {
      id: newId,
      title: `New Campaign ${formattedDate}`,
      message: "",
      date: new Date(),
      status: "Draft",
      from: "",
      currentStep: "message",
      saved: false,
    };
    setCampaigns(prev => [...prev, newCampaign]);
    navigate(`/app/inbox/campaigns/${newId}/message`);
  }

  function ChevronPlaceholder() {
    return <span style={{ display: "inline-block", width: CARET_WIDTH, minWidth: CARET_WIDTH, height: 1 }} />;
  }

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
    caretAlign = "right",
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
    caretAlign?: "right" | "default";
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
            selected ? "" : "hover:bg-gray-100"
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
          {/* Caret button floats right, aligned with notification bubbles */}
          {caretButton ? (
            <span style={{ display: "flex", alignItems: "center", marginLeft: 4 }}>
              {caretButton}
            </span>
          ) : hasChevron ? <ChevronPlaceholder /> : null}
          {typeof unread === "number" && <UnreadBadge count={unread} />}
        </div>
        {open && children}
      </div>
    );
  }

  const [selectedSubItem, setSelectedSubItem] = useState<string | null>(null);

  function getSelectedParentKey() {
    const allItems = [...PARENT_ITEMS_TOP, ...PARENT_ITEMS_MIDDLE, ...PARENT_ITEMS_BOTTOM];
    for (const item of allItems) {
      if (item.to && location.pathname.startsWith(item.to)) {
        return item.key;
      }
    }
    if (selectedSubItem) return "all-inboxes";
    return "all-inboxes";
  }
  const selectedParent = getSelectedParentKey();

  // Boxy caret button for All inboxes and Favorites
  function BoxCaretButton({
    open,
    selected,
    hover,
    onClick,
    onMouseEnter,
    onMouseLeave,
    "aria-label": ariaLabel,
  }: {
    open: boolean;
    selected: boolean;
    hover: boolean;
    onClick: (e: React.MouseEvent) => void;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
    "aria-label": string;
  }) {
    let bg = selected ? DARK_GREEN : GRAY_BG;
    if (hover && !selected) bg = GRAY_BG_HOVER;
    if (hover && selected) bg = DARKER_GREEN;
    return (
      <button
        type="button"
        aria-label={ariaLabel}
        onClick={e => {
          e.stopPropagation();
          onClick(e);
        }}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className="flex items-center justify-center"
        style={{
          width: 24,
          height: 24,
          minWidth: 24,
          minHeight: 24,
          borderRadius: 4,
          background: bg,
          border: "none",
          outline: "none",
          transition: "background 0.15s",
          cursor: "pointer",
          boxShadow: "none",
          alignSelf: "center",
          marginTop: 0,
          marginBottom: 0,
        }}
        tabIndex={0}
      >
        {open ? (
          <ChevronUp className="w-4 h-4" style={{ color: selected ? "#fff" : "#222" }} />
        ) : (
          <ChevronDown className="w-4 h-4" style={{ color: selected ? "#fff" : "#222" }} />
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
      <div className="px-4 pt-6 pb-4 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-lg">{t('inboxApp.inspector.inbox')}</h2>
          <button
            className="p-1 rounded hover:bg-gray-100"
            aria-label={t('inboxApp.inspector.settings')}
            type="button"
          >
            <Settings className="w-5 h-5 text-gray-700" />
          </button>
        </div>
        <div className="flex items-stretch">
          <button
            className="flex-1 flex items-center justify-center bg-black text-white font-semibold rounded-l-md hover:bg-gray-800 transition-colors"
            style={{
              height: 36,
              fontSize: 14,
              gap: 6,
            }}
            type="button"
          >
            <Plus className="w-5 h-5 mr-1" />
            <span>{t('inboxApp.inspector.newMessage')}</span>
          </button>
          <Popover>
            <PopoverTrigger asChild>
              <button
                className="px-2 bg-black text-white rounded-r-md hover:bg-gray-800 transition-colors border-l border-white/20"
                style={{ height: 36 }}
                aria-label={t('inboxApp.inspector.moreNewMessageOptions')}
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </PopoverTrigger>
            <PopoverContent align="start" className="p-1 w-48">
              <button
                className="w-full text-left flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-100"
                onClick={handleCreateCampaign}
              >
                <Megaphone className="w-4 h-4" />
                {t('inboxApp.inspector.newCampaign')}
              </button>
              <button className="w-full text-left flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-100">
                <MessageSquare className="w-4 h-4" />
                {t('inboxApp.inspector.directChat')}
              </button>
              <button className="w-full text-left flex items-center gap-2 px-2 py-1.5 rounded hover:bg-gray-100">
                <Users className="w-4 h-4" />
                {t('inboxApp.inspector.teamChat')}
              </button>
            </PopoverContent>
          </Popover>
        </div>
      </div>
      <div className="mb-2" />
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
              onClick={e => {
                if (item.to) {
                  navigate(item.to);
                  setSelectedSubItem(null);
                  resetFilters();
                }
              }}
              caretButton={
                <BoxCaretButton
                  open={allInboxesOpen}
                  selected={isSelected}
                  hover={allInboxesCaretHover}
                  onClick={() => setAllInboxesOpen(v => !v)}
                  onMouseEnter={() => setAllInboxesCaretHover(true)}
                  onMouseLeave={() => setAllInboxesCaretHover(false)}
                  aria-label={allInboxesOpen ? t('inboxApp.inspector.collapse') : t('inboxApp.inspector.expand')}
                />
              }
            >
              {allInboxesOpen && (
                <div className="pl-10 pr-2" style={{ background: GRAY_BG }}>
                  {displayedInboxes.map((child) => {
                    const isChildSelected = selectedSubItem === child.key;
                    return (
                      <div
                        key={child.label}
                        className={`flex items-center cursor-pointer rounded transition ${isChildSelected ? 'bg-gray-200' : 'hover:bg-gray-100'}`}
                        style={{
                          fontSize: 14,
                          fontWeight: 400,
                          minHeight: 0,
                          paddingTop: 4,
                          paddingBottom: 4,
                          userSelect: "none",
                          background: isChildSelected ? '#e5e7eb' : 'transparent',
                          margin: '2px -8px 2px -32px',
                          paddingLeft: 32,
                          paddingRight: 8,
                        }}
                        tabIndex={0}
                        onClick={() => {
                          setSelectedSubItem(child.key);
                          if (child.action) {
                            child.action();
                          }
                          navigate('/app/inbox/all-inboxes');
                        }}
                      >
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
                        {child.key === 'my-unreads' && <UnreadBadge count={child.unread || 0} />}
                      </div>
                    );
                  })}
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
            onClick={() => {
              if (item.to) {
                navigate(item.to);
                setSelectedSubItem(null);
              }
            }}
          />
        );
      })}
      <div className="border-t border-gray-200 my-2" />
      {PARENT_ITEMS_MIDDLE.map((item) => {
        const isSelected = selectedParent === item.key;
        return (
          <MenuRow
            key={item.key}
            icon={item.icon}
            label={item.label}
            selected={isSelected}
            onClick={() => {
              if (item.to) {
                navigate(item.to);
                setSelectedSubItem(null);
              }
            }}
          />
        );
      })}
      <div className="border-t border-gray-200 my-2" />
      {PARENT_ITEMS_BOTTOM.map((item) => {
        const isSelected = selectedParent === item.key;
        return (
          <MenuRow
            key={item.key}
            icon={item.icon}
            label={item.label}
            selected={isSelected}
            onClick={() => {
              if (item.to) {
                navigate(item.to);
                setSelectedSubItem(null);
              }
            }}
          />
        );
      })}
      <div className="border-t border-gray-200 my-2" />
      {/* Favorites row with caret, whole row clickable */}
      <MenuRow
        icon={<Star className="w-4 h-4" color={DARK_GREEN} />}
        label={t('inboxApp.inspector.favorites')}
        onClick={() => setFavoritesOpen((v) => !v)}
        open={favoritesOpen}
        hasChevron={false}
        isExpandable
        selected={false}
        caretButton={
          <BoxCaretButton
            open={favoritesOpen}
            selected={false}
            hover={favoritesCaretHover}
            onClick={() => setFavoritesOpen((v) => !v)}
            onMouseEnter={() => setFavoritesCaretHover(true)}
            onMouseLeave={() => setFavoritesCaretHover(false)}
            aria-label={favoritesOpen ? t('inboxApp.inspector.collapse') : t('inboxApp.inspector.expand')}
          />
        }
      >
        {favoritesOpen && (
          <div className="flex flex-col items-center text-center text-gray-400 py-4">
            <Users className="w-10 h-10 mb-2" style={{ color: "rgba(0,0,0,.3)" }} />
            <span className="text-base">{t('inboxApp.inspector.favoritesPlaceholder')}</span>
          </div>
        )}
      </MenuRow>
      <div className="flex-1" />
      <div className="px-4 py-3 text-xs text-gray-400 text-center border-t border-gray-200">
        {t('inboxApp.inspector.version')}
      </div>
    </aside>
  );
}