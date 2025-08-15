import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Download,
  Filter,
  Plus,
  Users as UsersIcon,
  Trash2,
  MoreVertical,
  SlidersHorizontal,
  ArrowUp,
  ArrowDown,
  Minus,
  Phone,
} from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { useAccount } from "@/context/AccountContext";
import { INITIAL_USERS } from "@/data/initialModel";
import { PHONE_NUMBERS } from "@/data/phoneNumbersModel";
import { useTranslation } from "react-i18next";

// --- Randomly assign phone numbers to inboxes at module load ---
function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Pool of realistic inbox/business names
const INBOX_NAMES = [
  "Support",
  "Sales",
  "Customer Success",
  "Billing",
  "Tech Support",
  "General Inquiries",
  "VIP Clients",
  "Marketing",
  "Product Feedback",
  "Onboarding",
  "Renewals",
  "Escalations",
  "Returns",
  "Partnerships",
  "Press",
  "Legal",
  "HR",
  "Recruiting",
  "IT Helpdesk",
  "Admin",
  "Logistics",
  "Procurement",
  "Compliance",
  "Events",
  "Demo Requests",
  "Account Management",
];

// Helper to get initials
function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// Generate a random list of inboxes with real users as team
function generateRandomInboxesWithChannels() {
  const inboxCount = getRandomInt(5, 15);
  const usedNames = new Set();
  const inboxes = [];
  // Copy phone numbers and shuffle for assignment
  const phoneNumbersPool = [...PHONE_NUMBERS].sort(() => Math.random() - 0.5);
  let phoneIdx = 0;

  for (let i = 0; i < inboxCount; i++) {
    // Pick a unique random name
    let name = "";
    let tries = 0;
    while ((!name || usedNames.has(name)) && tries < 10) {
      name = INBOX_NAMES[getRandomInt(0, INBOX_NAMES.length - 1)];
      tries++;
    }
    usedNames.add(name);

    // Pick 2–8 random users for this inbox
    const teamSize = getRandomInt(2, Math.min(8, INITIAL_USERS.length));
    // Shuffle and pick teamSize users
    const shuffled = [...INITIAL_USERS].sort(() => Math.random() - 0.5);
    const teamUsers = shuffled.slice(0, teamSize);
    const team = teamUsers.map((user) => {
      // Randomly assign agent/supervisor roles
      const agent = Math.random() < 0.7;
      const supervisor = Math.random() < 0.3;
      return {
        ...user,
        initials: getInitials(user.name),
        agent,
        supervisor,
      };
    });

    // Randomly assign 0–2 phone numbers as channels
    const numChannels = Math.random() < 0.5 ? 0 : getRandomInt(1, 2);
    const channels = [];
    for (let c = 0; c < numChannels && phoneIdx < phoneNumbersPool.length; c++) {
      const pn = phoneNumbersPool[phoneIdx++];
      channels.push({
        type: "phone",
        number: pn.number,
        name: pn.name,
      });
    }

    inboxes.push({
      id: i + 1,
      name,
      channels,
      team,
    });
  }
  return inboxes;
}

export const INBOXES = generateRandomInboxesWithChannels();

type ChannelType = {
  type: "facebook" | "instagram" | "phone" | "queue";
  label?: string;
  number?: string;
  name?: string;
  extra?: string;
};

type TeamMember = typeof INITIAL_USERS[number] & {
  initials: string;
  agent?: boolean;
  supervisor?: boolean;
};

type Inbox = {
  id: number;
  name: string;
  channels: ChannelType[];
  team: TeamMember[];
};

type InboxTableProps = {
  inboxes: Inbox[];
  onOpenTablePanel?: (props: any) => void;
  visible?: Record<string, boolean>;
  density?: "comfortable" | "compact";
  columnOrder?: string[];
  setVisible?: (v: any) => void;
  setDensity?: (d: any) => void;
  setColumnOrder?: (o: any) => void;
  rightPanelOpen?: boolean;
  onRowClick?: (inbox: Inbox) => void;
};

const DEFAULT_VISIBLE = {
  name: true,
  channels: true,
  team: true,
};
const DEFAULT_ORDER = ["name", "channels", "team"] as const;

// Overlapping team avatars, now using user avatars
function OverlappingTeamAvatars({ team }: { team: TeamMember[] }) {
  const maxVisible = 3;
  const visibleMembers = team.slice(0, maxVisible);
  const extraCount = team.length - maxVisible;
  const size = 38;

  return (
    <div className="flex items-center" style={{ minWidth: 0 }}>
      <div className="relative flex" style={{ minWidth: 0, height: size }}>
        {visibleMembers.map((member, idx) => (
          <div
            key={idx}
            className="absolute"
            style={{
              left: idx * (size * 0.5),
              zIndex: idx + 1,
              width: size,
              height: size,
            }}
            title={member.name}
          >
            <Avatar className="w-9 h-9 border-2 border-white shadow" style={{ background: "#eee" }}>
              {member.avatar ? (
                <AvatarImage src={member.avatar} alt={member.name} />
              ) : (
                <AvatarFallback>
                  {member.initials}
                </AvatarFallback>
              )}
            </Avatar>
          </div>
        ))}
        {extraCount > 0 && (
          <div
            className="flex items-center justify-center rounded-full border-2 border-white absolute bg-black text-white font-bold"
            style={{
              left: maxVisible * (size * 0.5),
              width: size,
              height: size,
              zIndex: 99,
              fontSize: 17,
              fontFamily: "sans-serif",
              userSelect: "none",
            }}
            title={`+${extraCount} more`}
          >
            +{extraCount}
          </div>
        )}
        <div style={{ width: (Math.min(team.length, maxVisible) + (extraCount > 0 ? 1 : 0)) * (size * 0.5) + size * 0.5, height: size, pointerEvents: "none" }} />
      </div>
    </div>
  );
}

// Tooltip for multiple phone numbers in channels column
function PhoneNumbersTooltip({ numbers, children }: { numbers: { number: string }[]; children: React.ReactNode }) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="cursor-pointer">{children}</span>
        </TooltipTrigger>
        <TooltipContent side="top" align="center" className="p-0 bg-white border border-gray-200 rounded shadow-lg min-w-[180px]">
          <div className="py-2">
            {numbers.map((n, idx) => (
              <div key={n.number} className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50">
                <Phone className="w-4 h-4 text-gray-900" />
                <span className="font-mono text-base text-gray-900 select-text">{n.number}</span>
              </div>
            ))}
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export function InboxTable({
  inboxes,
  onOpenTablePanel,
  visible: visibleProp,
  density: densityProp,
  columnOrder: columnOrderProp,
  setVisible,
  setDensity,
  setColumnOrder,
  rightPanelOpen = false,
  onRowClick,
}: InboxTableProps) {
  const { data } = useAccount();
  const realUsers = data.users;
  const { t } = useTranslation();

  const [localVisible, setLocalVisible] = useState<Record<string, boolean>>(DEFAULT_VISIBLE);
  const [localDensity, setLocalDensity] = useState<"comfortable" | "compact">("comfortable");
  const [localColumnOrder, setLocalColumnOrder] = useState<string[]>([...DEFAULT_ORDER]);
  const visible = visibleProp || localVisible;
  const density = densityProp || localDensity;
  const columnOrder = columnOrderProp || localColumnOrder;

  // --- New: selection and search state ---
  const [selected, setSelected] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [nameSort, setNameSort] = useState<"asc" | "desc">("asc");

  // Filtering and sorting
  const filtered = inboxes.filter(
    (i) => i.name.toLowerCase().includes(search.toLowerCase())
  );
  const sorted = [...filtered].sort((a, b) => {
    if (a.name === b.name) return 0;
    if (nameSort === "asc") return a.name.localeCompare(b.name);
    return b.name.localeCompare(a.name);
  });
  const total = sorted.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const paged = sorted.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const allSelected = paged.length > 0 && paged.every((i) => selected.includes(i.id));
  const someSelected = paged.some((i) => selected.includes(i.id)) && !allSelected;

  function handleSelectAllCheckbox() {
    if (allSelected || someSelected) {
      setSelected([]);
    } else {
      setSelected([...selected, ...paged.filter((i) => !selected.includes(i.id)).map((i) => i.id)]);
    }
  }
  function toggleSelect(id: number) {
    setSelected(selected.includes(id) ? selected.filter((i) => i !== id) : [...selected, id]);
  }
  function handleRowsPerPage(e: React.ChangeEvent<HTMLSelectElement>) {
    setRowsPerPage(Number(e.target.value));
    setPage(1);
  }
  function handleNameSort() {
    setNameSort((prev) => (prev === "asc" ? "desc" : "asc"));
  }

  const rowPad = density === "compact" ? "py-2" : "py-3";
  const cellPad = density === "compact" ? "px-2" : "px-2";

  // --- Selection bar (when rows are selected) ---
  const selectionBar = (
    <div className="flex items-center w-full min-h-[40px]">
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="relative w-56 ml-0">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"/>
            </svg>
          </span>
          <input
            className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-gray-100 border-0 shadow-none"
            placeholder={t('inbox.search')}
            value={search}
            onChange={e => setSearch(e.target.value)}
            type="text"
            aria-label="Search"
          />
        </div>
        <span className="text-base text-black font-medium ml-2">{t('inbox.selected', { count: selected.length })}</span>
        <div className="h-6 w-px bg-gray-200 mx-2" />
        <button
          className="text-base font-semibold text-black hover:underline"
          onClick={() => setSelected(filtered.map(i => i.id))}
          tabIndex={0}
          type="button"
        >
          {t('inbox.selectAll', { count: total })}
        </button>
        <button
          className="ml-2 text-base font-normal text-black hover:underline"
          onClick={() => setSelected([])}
          tabIndex={0}
          type="button"
        >
          {t('inbox.clear')}
        </button>
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-2 flex-shrink-0">
        <Button variant="ghost" size="icon" className="text-blue-700 p-0.5 w-8 h-8 hover:bg-blue-50" tabIndex={0}>
          <UsersIcon className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-blue-700 p-0.5 w-8 h-8 hover:bg-blue-50" tabIndex={0}>
          <Download className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-blue-700 p-0.5 w-8 h-8 hover:bg-blue-50" tabIndex={0}>
          <Trash2 className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-blue-700 p-0.5 w-8 h-8 hover:bg-blue-50" tabIndex={0}>
          <MoreVertical className="w-5 h-5" />
        </Button>
        <div className="h-6 w-px bg-gray-200 mx-2" />
        <Button
          variant="ghost"
          size="icon"
          className="p-0.5 w-8 h-8 text-blue-700 hover:bg-transparent focus:bg-transparent"
          aria-label="Filter"
        >
          <Filter className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );

  // --- Default bar (when no selection) ---
  const defaultBar = (
    <div className="flex items-center w-full min-h-[40px]">
      <div className="flex items-center gap-4 flex-shrink-0">
        <div className="relative w-56">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"/>
            </svg>
          </span>
          <input
            className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-gray-100 border-0 shadow-none"
            placeholder={t('inbox.search')}
            value={search}
            onChange={e => setSearch(e.target.value)}
            type="text"
            aria-label="Search"
            style={{ fontSize: 16 }}
          />
        </div>
        <button
          className="text-black font-medium px-2 py-1 rounded hover:bg-gray-100 transition"
          onClick={handleSelectAllCheckbox}
        >
          {t('inbox.selectAll', { count: total })}
        </button>
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-0">
        <div className="h-6 w-px bg-gray-200 mr-2" />
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="text-blue-700 p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
            aria-label="Export"
          >
            <Download className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-blue-700 p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
            aria-label="Modify table"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-row h-full w-full items-stretch relative min-w-0">
      <div
        className="relative flex-1 min-w-0 h-full"
        style={{
          marginRight: rightPanelOpen ? 340 : 0,
          transition: "margin-right 0.3s cubic-bezier(.4,1,.4,1)",
        }}
      >
        <div className="flex flex-col min-h-0 min-w-0 h-full transition-all duration-300 ease-in-out">
          <div className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-transparent z-10" style={{ maxWidth: "100vw" }}>
            <div className="flex items-center justify-between mb-4 gap-4 flex-wrap max-w-full">
              <h1 className="text-3xl font-bold text-black dark:text-white">{t('inbox.inboxes')}</h1>
              <Button className="bg-black dark:bg-[#181c20] text-white hover:bg-gray-900 dark:hover:bg-[#23272c] flex items-center gap-2 px-4 py-2 rounded" size="sm">
                <Plus className="w-5 h-5 mr-1" />
                {t('inbox.createInbox')}
              </Button>
            </div>
            {/* Search bar and actions */}
            <div className="mb-2 max-w-full">
              {selected.length > 0 ? selectionBar : defaultBar}
            </div>
          </div>
          <div className="flex flex-col flex-1 min-h-0 px-6 pb-6 min-w-0">
            <div
              className="flex-1 min-h-0 rounded overflow-x-auto w-full max-w-full min-w-0 bg-white dark:bg-[#23272c]"
              style={{
                transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
              }}
            >
              <table className="w-full text-sm" style={{ minWidth: 700 }}>
                <thead>
                  <tr className="border-t border-b border-gray-200 dark:border-[#23272c]">
                    {columnOrder.map((colKey) => {
                      if (!visible[colKey]) return null;
                      if (colKey === "name") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[180px] font-bold bg-white dark:bg-[#23272c]`}>
                            <div className="flex items-center gap-2">
                              <SquareCheckbox
                                checked={allSelected}
                                indeterminate={someSelected}
                                onCheckedChange={handleSelectAllCheckbox}
                                aria-label="Select all"
                                className="w-4 h-4"
                                iconClassName="w-3 h-3"
                              />
                              <button
                                type="button"
                                onClick={handleNameSort}
                                className="p-0 m-0 bg-transparent border-0 focus:outline-none flex items-center"
                                aria-label="Sort by name"
                                tabIndex={0}
                              >
                                {nameSort === "asc" ? (
                                  <ArrowUp className="w-4 h-4 text-gray-500 dark:text-gray-300" />
                                ) : (
                                  <ArrowDown className="w-4 h-4 text-gray-500 dark:text-gray-300" />
                                )}
                              </button>
                              <span className="font-bold">{t('inbox.name')}</span>
                            </div>
                          </th>
                        );
                      }
                      if (colKey === "channels") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-center min-w-[200px] font-bold bg-white dark:bg-[#23272c]`}>{t('inbox.channels')}</th>
                        );
                      }
                      if (colKey === "team") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[180px] font-bold bg-white dark:bg-[#23272c]`}>{t('inbox.inboxTeam')}</th>
                        );
                      }
                      return null;
                    })}
                  </tr>
                </thead>
                <tbody>
                  {paged.map((inbox) => {
                    // Only show phone channels for this column
                    const phoneChannels = (inbox.channels || []).filter(ch => ch.type === "phone");
                    // --- TEAM COLUMN LOGIC: correlate to real users with at least one role ---
                    // Build a lookup for agent/supervisor roles for each user in this inbox
                    const teamMap: Record<number, { agent: boolean; supervisor: boolean }> = {};
                    if (Array.isArray(inbox.team)) {
                      for (const member of inbox.team) {
                        teamMap[member.id] = {
                          agent: !!member.agent,
                          supervisor: !!member.supervisor,
                        };
                      }
                    }
                    // Only include real users who are assigned as agent or supervisor
                    const teamUsers = realUsers
                      .map((user) => ({
                        ...user,
                        agent: teamMap[user.id]?.agent ?? false,
                        supervisor: teamMap[user.id]?.supervisor ?? false,
                        initials: getInitials(user.name),
                      }))
                      .filter((user) => user.agent || user.supervisor);

                    return (
                      <tr
                        key={inbox.id}
                        className="border-b border-gray-100 dark:border-[#23272c] hover:bg-gray-50 dark:hover:bg-[#23272c] cursor-pointer transition"
                        onClick={() => onRowClick && onRowClick(inbox)}
                        tabIndex={0}
                        style={{ userSelect: "none" }}
                      >
                        {columnOrder.map((colKey) => {
                          if (!visible[colKey]) return null;
                          if (colKey === "name") {
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                <div className="flex items-center gap-2">
                                  <SquareCheckbox
                                    checked={selected.includes(inbox.id)}
                                    onCheckedChange={() => toggleSelect(inbox.id)}
                                    aria-label={`Select ${inbox.name}`}
                                    className="w-4 h-4"
                                    iconClassName="w-3 h-3"
                                    onClick={e => e.stopPropagation()}
                                  />
                                  <span className="font-medium text-black dark:text-white">{inbox.name}</span>
                                </div>
                              </td>
                            );
                          }
                          if (colKey === "channels") {
                            // Style: single number = show as text, multiple = summary text with tooltip, none = em dash
                            if (phoneChannels.length === 0) {
                              return (
                                <td key={colKey} className={`${cellPad} ${rowPad} text-center`}>
                                  <span className="text-gray-400 text-lg">{t('inbox.noItems')}</span>
                                </td>
                              );
                            }
                            if (phoneChannels.length === 1) {
                              return (
                                <td key={colKey} className={`${cellPad} ${rowPad} text-center`}>
                                  <span className="font-mono text-base text-gray-900">{phoneChannels[0].number}</span>
                                </td>
                              );
                            }
                            // Multiple numbers: plain text with tooltip on hover
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad} text-center`}>
                                <PhoneNumbersTooltip numbers={phoneChannels}>
                                  <span className="text-base text-gray-900">{t('inbox.phoneNumbersCount', { count: phoneChannels.length })}</span>
                                </PhoneNumbersTooltip>
                              </td>
                            );
                          }
                          if (colKey === "team") {
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                {teamUsers.length === 0 ? (
                                  <span className="text-gray-700 dark:text-gray-300">{t('inbox.noItems')}</span>
                                ) : (
                                  <OverlappingTeamAvatars team={teamUsers} />
                                )}
                              </td>
                            );
                          }
                          return null;
                        })}
                      </tr>
                    );
                  })}
                  {paged.length === 0 && (
                    <tr>
                      <td colSpan={columnOrder.length} className="text-center py-8 text-gray-400 dark:text-gray-500">
                        {t('inbox.noInboxesFound')}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            {/* Pagination */}
            <div className="sticky bottom-0 left-0 right-0 bg-white dark:bg-[#23272c] border-t border-gray-200 dark:border-[#23272c] z-20 flex items-center justify-between mt-2 flex-wrap gap-2 px-0 py-3" style={{ minHeight: 56 }}>
              <div className="flex items-center gap-2 pl-2">
                <span className="text-sm text-gray-600 dark:text-gray-300">{t('inbox.rowsPerPage')}</span>
                <select
                  className="border border-gray-300 dark:border-[#23272c] rounded px-2 py-1 text-sm bg-white dark:bg-[#23272c] text-gray-900 dark:text-white"
                  value={rowsPerPage}
                  onChange={handleRowsPerPage}
                >
                  {[10, 25, 50, 100].map(n => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                {total === 0
                  ? "0"
                  : t('inbox.pageRange', { start: (page - 1) * rowsPerPage + 1, end: Math.min(page * rowsPerPage, total), total })}
              </div>
              <div className="flex items-center gap-1 pr-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full text-black dark:text-white"
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Button>
                <span className="text-sm text-black dark:text-white">{t('inbox.pageInfo', { page, pageCount: pageCount || 1 })}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full text-black dark:text-white"
                  disabled={page === pageCount || pageCount === 0}
                  onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                >
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}