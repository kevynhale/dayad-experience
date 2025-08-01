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
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { INITIAL_USERS } from "@/data/initialModel";
import { PHONE_NUMBERS } from "@/data/phoneNumbersModel";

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

const FILTER_OPTIONS = [
  { label: "Channel type", value: "channelType" },
  { label: "Team member", value: "teamMember" },
];

const MORE_MENU_ITEMS = [
  "Change settings",
  "Add team members",
  "Remove from inbox",
  "Delete inbox",
];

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
  const [localVisible, setLocalVisible] = useState<Record<string, boolean>>(DEFAULT_VISIBLE);
  const [localDensity, setLocalDensity] = useState<"comfortable" | "compact">("comfortable");
  const [localColumnOrder, setLocalColumnOrder] = useState<string[]>([...DEFAULT_ORDER]);
  const visible = visibleProp || localVisible;
  const density = densityProp || localDensity;
  const columnOrder = columnOrderProp || localColumnOrder;

  const [selected, setSelected] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [nameSort, setNameSort] = useState<"asc" | "desc">("asc");
  const [moreOpen, setMoreOpen] = useState(false);
  const [filterBarOpen, setFilterBarOpen] = useState(false);
  const [filterPopoverOpen, setFilterPopoverOpen] = useState(false);
  const [hoveredPopover, setHoveredPopover] = useState<number | null>(null);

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
  function handleClearSelection() {
    setSelected([]);
  }
  function handleNameSort() {
    setNameSort((prev) => (prev === "asc" ? "desc" : "asc"));
  }
  function handleToggleColumn(key: string) {
    if (key === "name") return; // Name is always visible
    if (setVisible) setVisible((v: any) => ({ ...v, [key]: !v[key] }));
    else setLocalVisible((v) => ({ ...v, [key]: !v[key] }));
  }
  function handleResetColumns() {
    if (setVisible) setVisible(DEFAULT_VISIBLE);
    else setLocalVisible(DEFAULT_VISIBLE);
    if (setDensity) setDensity("comfortable");
    else setLocalDensity("comfortable");
    if (setColumnOrder) setColumnOrder([...DEFAULT_ORDER]);
    else setLocalColumnOrder([...DEFAULT_ORDER]);
  }

  const rowPad = density === "compact" ? "py-2" : "py-3";
  const cellPad = density === "compact" ? "px-2" : "px-2";

  // --- Top bar (search + actions), matches Users page ---
  const topBar = (
    <div className="flex items-center w-full min-h-[40px] mb-2">
      <div className="flex items-center gap-4 flex-shrink-0">
        <div className="relative w-56">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"/>
            </svg>
          </span>
          <input
            className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 dark:bg-[#181c20] text-gray-700 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:bg-gray-100 dark:focus:bg-[#181c20] border-0 shadow-none"
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            type="text"
            aria-label="Search"
          />
        </div>
        <button
          className="text-black dark:text-white font-medium px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-[#23272c] transition"
          onClick={handleSelectAllCheckbox}
        >
          Select all {total}
        </button>
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-0">
        <div className="h-6 w-px bg-gray-200 dark:border-[#23272c] mr-2" />
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="text-blue-700 dark:text-blue-400 p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
            aria-label="Export"
          >
            <Download className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={`p-0.5 w-8 h-8 ${filterBarOpen ? "bg-blue-50 dark:bg-[#23272c] text-blue-700 dark:text-blue-400" : "text-blue-700 dark:text-blue-400 hover:bg-transparent focus:bg-transparent"}`}
            aria-label="Filter"
            onClick={() => setFilterBarOpen((v) => !v)}
          >
            <Filter className={`w-5 h-5 ${filterBarOpen ? "text-blue-700 dark:text-blue-400" : ""}`} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-blue-700 dark:text-blue-400 p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
            aria-label="Modify table"
            onClick={() => {
              if (onOpenTablePanel) {
                onOpenTablePanel({
                  visible,
                  onToggle: handleToggleColumn,
                  onReset: handleResetColumns,
                  density,
                  onDensityChange: setDensity ? setDensity : setLocalDensity,
                  columnOrder,
                  onColumnOrderChange: setColumnOrder ? setColumnOrder : setLocalColumnOrder,
                });
              }
            }}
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
              <h1 className="text-3xl font-bold text-black dark:text-white">Inboxes</h1>
              <Button className="bg-black dark:bg-[#181c20] text-white hover:bg-gray-900 dark:hover:bg-[#23272c] flex items-center gap-2 px-4 py-2 rounded" size="sm">
                <Plus className="w-5 h-5 mr-1" />
                Create an inbox
              </Button>
            </div>
            {topBar}
            {/* Filter bar (optional, as in Users page) */}
            {filterBarOpen && (
              <div className="pt-2">
                <div className="border-t border-gray-200 dark:border-[#23272c]" />
              </div>
            )}
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out`}
              style={{
                maxHeight: filterBarOpen ? 52 : 0,
                opacity: filterBarOpen ? 1 : 0,
              }}
            >
              <div className="flex items-center px-0 pt-3 pb-1">
                {filterPopoverOpen ? (
                  <Popover open={filterPopoverOpen} onOpenChange={setFilterPopoverOpen}>
                    <PopoverTrigger asChild>
                      <button
                        className="w-8 h-8 flex items-center justify-center rounded bg-black dark:bg-[#181c20]"
                        aria-label="Remove filter"
                        type="button"
                        tabIndex={0}
                        style={{ minWidth: 32, minHeight: 32 }}
                      >
                        <Minus className="w-6 h-6 text-white" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent align="start" className="w-56 p-0 dark:bg-[#23272c]">
                      <div className="p-4">
                        <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-3">Filter by</div>
                        <div className="flex flex-col gap-2">
                          {FILTER_OPTIONS.map((opt) => (
                            <button
                              key={opt.value}
                              className="w-full text-left px-2 py-1.5 rounded hover:bg-gray-100 dark:hover:bg-[#181c20] text-base text-gray-900 dark:text-gray-100"
                              tabIndex={0}
                              type="button"
                              onClick={() => setFilterPopoverOpen(false)}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                ) : (
                  <Button
                    variant="default"
                    className="bg-black dark:bg-[#181c20] text-white hover:bg-gray-900 dark:hover:bg-[#23272c] rounded px-4 py-2 text-base font-medium flex items-center gap-2"
                    size="sm"
                    onClick={() => setFilterPopoverOpen(true)}
                  >
                    <Plus className="w-5 h-5 mr-1" />
                    Add filter
                  </Button>
                )}
              </div>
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
                              <span className="font-bold">Name</span>
                            </div>
                          </th>
                        );
                      }
                      if (colKey === "channels") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[200px] font-bold bg-white dark:bg-[#23272c]`}>Channels</th>
                        );
                      }
                      if (colKey === "team") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[180px] font-bold bg-white dark:bg-[#23272c]`}>Team</th>
                        );
                      }
                      return null;
                    })}
                  </tr>
                </thead>
                <tbody>
                  {paged.map((inbox) => (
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
                          return (
                            <td key={colKey} className={`${cellPad} ${rowPad}`}>
                              {inbox.channels && inbox.channels.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                  {inbox.channels.map((ch, idx) =>
                                    ch.type === "phone" ? (
                                      <span key={ch.number} className="inline-flex items-center gap-1 px-2 py-1 rounded bg-blue-50 text-blue-700 text-xs font-medium border border-blue-200">
                                        <Phone className="w-4 h-4 mr-1" />
                                        {ch.number}
                                      </span>
                                    ) : (
                                      <span key={idx} className="inline-flex items-center gap-1 px-2 py-1 rounded bg-gray-100 text-gray-700 text-xs font-medium border border-gray-200">
                                        {ch.label || ch.type}
                                      </span>
                                    )
                                  )}
                                </div>
                              ) : (
                                <span className="text-gray-400">—</span>
                              )}
                            </td>
                          );
                        }
                        if (colKey === "team") {
                          return (
                            <td key={colKey} className={`${cellPad} ${rowPad}`}>
                              {inbox.team.length === 0 ? (
                                <span className="text-gray-700 dark:text-gray-300">—</span>
                              ) : (
                                <OverlappingTeamAvatars team={inbox.team} />
                              )}
                            </td>
                          );
                        }
                        return null;
                      })}
                    </tr>
                  ))}
                  {paged.length === 0 && (
                    <tr>
                      <td colSpan={columnOrder.length} className="text-center py-8 text-gray-400 dark:text-gray-500">
                        No inboxes found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="sticky bottom-0 left-0 right-0 bg-white dark:bg-[#23272c] border-t border-gray-200 dark:border-[#23272c] z-10 flex items-center justify-between mt-2 flex-wrap gap-2 px-0 py-3">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 dark:text-gray-300">Rows per page</span>
                <select
                  className="border border-gray-300 dark:border-[#23272c] rounded px-2 py-1 text-sm bg-white dark:bg-[#23272c] text-gray-900 dark:text-white"
                  value={rowsPerPage}
                  onChange={handleRowsPerPage}
                >
                  {[25, 50, 100].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                {total === 0
                  ? "0"
                  : `${(page - 1) * rowsPerPage + 1}-${Math.min(page * rowsPerPage, total)} of ${total}`}
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full text-black dark:text-white"
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Button>
                <span className="text-sm text-black dark:text-white">{`Page ${page}/${pageCount || 1}`}</span>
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