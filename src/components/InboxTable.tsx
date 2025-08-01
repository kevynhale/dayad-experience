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
  X,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
import { Dialog, DialogContent } from "@/components/ui/dialog";

const PAGE_SIZE_OPTIONS = [25, 50, 100];
const PANEL_WIDTH = 340;

type ChannelType = {
  type: "facebook" | "instagram" | "phone" | "queue";
  label: string;
  value?: string;
  extra?: string;
};

type TeamMember = {
  name: string;
  initials: string;
  color: string;
};

type Inbox = {
  id: number;
  name: string;
  channels: ChannelType[];
  team: TeamMember[];
};

const CHANNEL_ICONS: Record<string, React.ReactNode> = {
  facebook: (
    <svg width="18" height="18" viewBox="0 0 18 18" className="inline mr-2" fill="none">
      <circle cx="9" cy="9" r="9" fill="#1877F2"/>
      <path d="M12.5 9.75H10.75V15H8.25V9.75H7V7.5H8.25V6.5C8.25 5.25736 9.25736 4.25 10.5 4.25H12.5V6.5H10.75V7.5H12.5V9.75Z" fill="white"/>
    </svg>
  ),
  instagram: (
    <svg width="18" height="18" viewBox="0 0 18 18" className="inline mr-2" fill="none">
      <rect width="18" height="18" rx="4" fill="#E1306C"/>
      <circle cx="9" cy="9" r="3" stroke="white" strokeWidth="1.5"/>
      <circle cx="13" cy="5" r="1" fill="white"/>
    </svg>
  ),
  phone: (
    <svg width="18" height="18" viewBox="0 0 18 18" className="inline mr-2" fill="none">
      <rect width="18" height="18" rx="4" fill="#222"/>
      <path d="M5 6.5C5 10.09 7.91 13 11.5 13H13V11.5C13 11.22 12.78 11 12.5 11H11.5C10.12 11 9 9.88 9 8.5V7.5C9 7.22 8.78 7 8.5 7H7C6.72 7 6.5 6.78 6.5 6.5V5H5V6.5Z" fill="white"/>
    </svg>
  ),
  queue: (
    <svg width="18" height="18" viewBox="0 0 18 18" className="inline mr-2" fill="none">
      <rect width="18" height="18" rx="4" fill="#222"/>
      <path d="M5 7h8v1H5V7zm0 3h8v1H5v-1z" fill="white"/>
    </svg>
  ),
};

const TEAM_COLORS = [
  "bg-[#8e44ad]", // purple
  "bg-[#2980b9]", // blue
  "bg-[#16a085]", // teal
  "bg-[#e67e22]", // orange
  "bg-[#c0392b]", // red
  "bg-[#2d3436]", // dark
  "bg-[#f39c12]", // yellow
  "bg-[#27ae60]", // green
  "bg-[#d35400]", // brown
  "bg-[#34495e]", // navy
];

export const INBOXES: Inbox[] = [
  {
    id: 1,
    name: "Location",
    channels: [{ type: "phone", label: "+1 385 300 2743" }],
    team: [{ name: "Alice Martin", initials: "AM", color: TEAM_COLORS[0] }],
  },
  {
    id: 2,
    name: "Lorena test",
    channels: [],
    team: [{ name: "Rosa Cruz", initials: "RC", color: TEAM_COLORS[1] }],
  },
  {
    id: 3,
    name: "Martin Chat",
    channels: [],
    team: [{ name: "Martin Miller", initials: "MM", color: TEAM_COLORS[3] }],
  },
  {
    id: 4,
    name: "Martin testfest",
    channels: [],
    team: [
      { name: "Martin Miller", initials: "MM", color: TEAM_COLORS[3] },
      { name: "Sam Doe", initials: "SD", color: TEAM_COLORS[2] },
    ],
  },
  {
    id: 5,
    name: "Michel's",
    channels: [],
    team: [{ name: "Michel P.", initials: "MP", color: TEAM_COLORS[4] }],
  },
  {
    id: 6,
    name: "My TalkTalk Inbox",
    channels: [],
    team: [],
  },
  {
    id: 7,
    name: "nnn",
    channels: [{ type: "phone", label: "+1 385 243 0908" }],
    team: [
      { name: "Alice N.", initials: "AN", color: TEAM_COLORS[2] },
      { name: "Nina R.", initials: "NR", color: TEAM_COLORS[0] },
      { name: "Rosa S.", initials: "RS", color: TEAM_COLORS[4] },
    ],
  },
  {
    id: 8,
    name: "Omnichannel Inbox",
    channels: [
      { type: "facebook", label: "Inbox test" },
      { type: "instagram", label: "Inbox test" },
      { type: "phone", label: "+13853900710" },
      { type: "queue", label: "Call Queue Dial Plan 1 385 300 2678", extra: "+1 385 300 2678" },
    ],
    team: [
      { name: "Paul G.", initials: "PG", color: TEAM_COLORS[5] },
      { name: "Phil W.", initials: "PW", color: TEAM_COLORS[1] },
      { name: "Wendy B.", initials: "WB", color: TEAM_COLORS[6] },
      { name: "Extra 1", initials: "E1", color: TEAM_COLORS[7] },
      { name: "Extra 2", initials: "E2", color: TEAM_COLORS[8] },
      { name: "Extra 3", initials: "E3", color: TEAM_COLORS[9] },
      { name: "Extra 4", initials: "E4", color: TEAM_COLORS[0] },
      { name: "Extra 5", initials: "E5", color: TEAM_COLORS[1] },
      { name: "Extra 6", initials: "E6", color: TEAM_COLORS[2] },
      { name: "Extra 7", initials: "E7", color: TEAM_COLORS[3] },
      { name: "Extra 8", initials: "E8", color: TEAM_COLORS[4] },
      { name: "Extra 9", initials: "E9", color: TEAM_COLORS[5] },
      { name: "Extra 10", initials: "E10", color: TEAM_COLORS[6] },
      { name: "Extra 11", initials: "E11", color: TEAM_COLORS[7] },
      { name: "Extra 12", initials: "E12", color: TEAM_COLORS[8] },
      { name: "Extra 13", initials: "E13", color: TEAM_COLORS[9] },
      { name: "Extra 14", initials: "E14", color: TEAM_COLORS[0] },
      { name: "Extra 15", initials: "E15", color: TEAM_COLORS[1] },
      { name: "Extra 16", initials: "E16", color: TEAM_COLORS[2] },
      { name: "Extra 17", initials: "E17", color: TEAM_COLORS[3] },
      { name: "Extra 18", initials: "E18", color: TEAM_COLORS[4] },
      { name: "Extra 19", initials: "E19", color: TEAM_COLORS[5] },
      { name: "Extra 20", initials: "E20", color: TEAM_COLORS[6] },
      { name: "Extra 21", initials: "E21", color: TEAM_COLORS[7] },
      { name: "Extra 22", initials: "E22", color: TEAM_COLORS[8] },
      { name: "Extra 23", initials: "E23", color: TEAM_COLORS[9] },
    ],
  },
  {
    id: 9,
    name: "patate",
    channels: [],
    team: [{ name: "Rex E.", initials: "RE", color: TEAM_COLORS[8] }],
  },
  {
    id: 10,
    name: "PL's chat queue",
    channels: [],
    team: [],
  },
];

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

// --- Modify Table Panel: show all columns ---
import { ColumnSettingsPanel } from "@/components/ColumnSettingsPanel";
function InboxColumnSettingsPanel(props: any) {
  // For Inbox, columns are: name (locked), channels, team
  const COLUMNS = [
    { key: "name", label: "Name", locked: true },
    { key: "channels", label: "Channels" },
    { key: "team", label: "Team" },
  ];
  // Map props to match ColumnSettingsPanel
  return (
    <ColumnSettingsPanel
      {...props}
      columnOrder={props.columnOrder}
      onColumnOrderChange={props.onColumnOrderChange}
      visible={props.visible}
      onToggle={props.onToggle}
      onReset={props.onReset}
      density={props.density}
      onDensityChange={props.onDensityChange}
      mode="table"
      columns={COLUMNS}
    />
  );
}

// --- Create Inbox Modal ---
function CreateInboxModal({ open, onClose, onCreate }: { open: boolean; onClose: () => void; onCreate: (name: string) => void }) {
  const [name, setName] = useState("");
  const canCreate = name.trim().length > 0;
  return (
    <Dialog open={open} onOpenChange={v => { if (!v) onClose(); }}>
      <DialogContent className="rounded-2xl p-0 max-w-md w-full shadow-2xl border border-gray-200" style={{ minWidth: 380 }}>
        <form
          onSubmit={e => {
            e.preventDefault();
            if (canCreate) {
              onCreate(name.trim());
              setName("");
            }
          }}
        >
          <div className="p-8 pb-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-black">Create an inbox</h2>
              <button
                type="button"
                className="p-1 rounded hover:bg-gray-100"
                aria-label="Close"
                onClick={onClose}
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>
            </div>
            <label className="block text-base font-medium text-gray-900 mb-2" htmlFor="inbox-name">
              Inbox name
            </label>
            <input
              id="inbox-name"
              className="w-full border border-gray-400 rounded-md px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="Give your inbox a name"
              value={name}
              onChange={e => setName(e.target.value)}
              autoFocus
            />
          </div>
          <div className="flex items-center justify-end gap-4 px-8 pb-6 pt-2">
            <button
              type="button"
              className="text-base font-medium text-gray-700 hover:underline"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`rounded px-5 py-2 text-base font-semibold transition ${
                canCreate
                  ? "bg-black text-white hover:bg-gray-900"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
              disabled={!canCreate}
            >
              Create
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function InboxTable({
  inboxes: inboxesProp,
  onOpenTablePanel,
  visible: visibleProp,
  density: densityProp,
  columnOrder: columnOrderProp,
  setVisible,
  setDensity,
  setColumnOrder,
  rightPanelOpen = false,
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
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
  const [nameSort, setNameSort] = useState<"asc" | "desc">("asc");
  const [moreOpen, setMoreOpen] = useState(false);
  const [filterBarOpen, setFilterBarOpen] = useState(false);
  const [filterPopoverOpen, setFilterPopoverOpen] = useState(false);
  const [hoveredPopover, setHoveredPopover] = useState<number | null>(null);

  // Create Inbox Modal
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [inboxes, setInboxes] = useState<Inbox[]>(inboxesProp);

  // Add new inbox
  function handleCreateInbox(name: string) {
    setInboxes([
      ...inboxes,
      {
        id: Math.max(0, ...inboxes.map(i => i.id)) + 1,
        name,
        channels: [],
        team: [],
      },
    ]);
    setCreateModalOpen(false);
  }

  // Filter, sort, and paginate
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

  // --- Selection bar (appears when rows are selected) ---
  const selectionBar = (
    <div className="flex items-center w-full min-h-[40px]">
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="relative w-56 ml-0">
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
        <span className="text-base text-black dark:text-white font-medium ml-2">{selected.length} selected</span>
        <div className="h-6 w-px bg-gray-200 dark:bg-[#23272c] mx-2" />
        <button
          className="text-base font-semibold text-black dark:text-white hover:underline"
          onClick={() => setSelected(sorted.map(i => i.id))}
          tabIndex={0}
          type="button"
        >
          Select all {total}
        </button>
        <button
          className="ml-2 text-base font-normal text-black dark:text-white hover:underline"
          onClick={handleClearSelection}
          tabIndex={0}
          type="button"
        >
          Clear
        </button>
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-2 flex-shrink-0">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-[#23272c]" tabIndex={0}>
                <UsersIcon className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Add to team</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-[#23272c]" tabIndex={0}>
                <Download className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Export selection</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-[#23272c]" tabIndex={0}>
                <Trash2 className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Delete selection</TooltipContent>
          </Tooltip>
          <Popover open={moreOpen} onOpenChange={setMoreOpen}>
            <Tooltip>
              <PopoverTrigger asChild>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-[#23272c]" tabIndex={0}>
                    <MoreVertical className="w-5 h-5" />
                  </Button>
                </TooltipTrigger>
              </PopoverTrigger>
              <TooltipContent>More actions</TooltipContent>
            </Tooltip>
            <PopoverContent align="end" className="w-64 p-0 dark:bg-[#23272c]">
              <div className="py-2">
                {MORE_MENU_ITEMS.map((item) => (
                  <button
                    key={item}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-[#181c20] text-base text-gray-900 dark:text-gray-100"
                    tabIndex={0}
                    type="button"
                    onClick={() => setMoreOpen(false)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </PopoverContent>
          </Popover>
          <div className="h-6 w-px bg-gray-200 dark:bg-[#23272c] mx-2" />
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={`p-0.5 w-8 h-8 ${filterBarOpen ? "text-blue-700 dark:text-blue-400" : "text-blue-700 dark:text-blue-400"} ${filterBarOpen ? "bg-blue-50 dark:bg-[#23272c]" : "hover:bg-transparent focus:bg-transparent"}`}
                aria-label="Filter"
                onClick={() => setFilterBarOpen((v) => !v)}
              >
                <Filter className={`w-5 h-5 ${filterBarOpen ? "text-blue-700 dark:text-blue-400" : ""}`} />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Filter</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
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
            </TooltipTrigger>
            <TooltipContent>Modify table</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );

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
        <div className="h-6 w-px bg-gray-200 dark:bg-[#23272c] mr-2" />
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
    <>
      <CreateInboxModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onCreate={handleCreateInbox}
      />
      <div className="flex flex-row h-full w-full items-stretch relative min-w-0">
        <div
          className="relative flex-1 min-w-0 h-full"
          style={{
            marginRight: rightPanelOpen ? PANEL_WIDTH : 0,
            transition: "margin-right 0.3s cubic-bezier(.4,1,.4,1)",
          }}
        >
          <div className="flex flex-col min-h-0 min-w-0 h-full transition-all duration-300 ease-in-out">
            <div className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-transparent z-10" style={{ maxWidth: "100vw" }}>
              <div className="flex items-center justify-between mb-4 gap-4 flex-wrap max-w-full">
                <h1 className="text-3xl font-bold text-black dark:text-white">Inboxes</h1>
                <Button
                  className="bg-black dark:bg-[#181c20] text-white hover:bg-gray-900 dark:hover:bg-[#23272c] flex items-center gap-2 px-4 py-2 rounded"
                  size="sm"
                  onClick={() => setCreateModalOpen(true)}
                >
                  <Plus className="w-5 h-5 mr-1" />
                  Create an inbox
                </Button>
              </div>
              {selected.length > 0 ? selectionBar : topBar}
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
Here’s how I’ll address your requests:

1. **Modify Table Panel:** The panel will now show toggles for all three columns: Name (locked), Channels, and Team.
2. **Selection Bar:** When rows are selected, a selection bar with "Select all", "Clear", and action icons will appear, just like on the Users page.
3. **Create Inbox Modal:** Clicking "Create an inbox" opens a modal (matching your screenshot) to input the inbox name, with Cancel/Create buttons and correct enable/disable logic.

---

<dyad-write path="src/components/ColumnSettingsPanel.tsx" description="Allow InboxTable to pass custom columns for modify table panel.">
import React, { useState } from "react";
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { Button } from "@/components/ui/button";
import { X, GripVertical, Lock, ChevronDown, Check, ArrowUpRight, Monitor } from "lucide-react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

type ColumnKey = string;

type PanelMode = "table" | "setup" | "cart" | "notifications" | "help" | "gopilot";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  visible?: Record<ColumnKey, boolean>;
  onToggle?: (key: ColumnKey) => void;
  onReset?: () => void;
  density?: "comfortable" | "compact";
  onDensityChange?: (d: "comfortable" | "compact") => void;
  columnOrder?: ColumnKey[];
  onColumnOrderChange?: (order: ColumnKey[]) => void;
  mode?: PanelMode;
  columns?: { key: ColumnKey; label: string; locked?: boolean }[];
  onRequestModal?: () => void;
};

function SortableColumnRow({
  col,
  visible,
  onToggle,
  disabled,
  listeners,
  attributes,
  isDragging,
  style,
}: {
  col: { key: ColumnKey; label: string; locked?: boolean };
  visible: boolean;
  onToggle: (key: ColumnKey) => void;
  disabled: boolean;
  listeners?: any;
  attributes?: any;
  isDragging?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={[
        "flex items-center gap-2 py-1 bg-white",
        isDragging ? "z-20 shadow-lg rounded" : "",
      ].join(" ")}
      style={style}
      {...attributes}
      {...listeners}
    >
      <span
        className={[
          "flex items-center justify-center cursor-grab",
          disabled ? "opacity-40 cursor-not-allowed" : "",
        ].join(" ")}
        tabIndex={-1}
        aria-label="Drag handle"
      >
        <GripVertical className="w-4 h-4 text-gray-400" />
      </span>
      {col.locked ? (
        <span className="flex items-center gap-1 text-sm font-medium text-gray-900">
          {col.label}
          <Lock className="w-3 h-3 ml-1 text-gray-400" />
        </span>
      ) : (
        <>
          <span className="text-sm text-gray-900 flex-1">{col.label}</span>
          <SquareCheckbox
            checked={visible}
            onCheckedChange={() => onToggle(col.key)}
            aria-label={`Show ${col.label}`}
            className="w-4 h-4"
            iconClassName="w-3 h-3"
          />
        </>
      )}
    </div>
  );
}

function SortableColumnList({
  columns,
  visible,
  onToggle,
  onOrderChange,
}: {
  columns: { key: ColumnKey; label: string; locked?: boolean }[];
  visible: Record<ColumnKey, boolean>;
  onToggle: (key: ColumnKey) => void;
  onOrderChange: (order: ColumnKey[]) => void;
}) {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const locked = columns.filter((c) => c.locked);
  const sortable = columns.filter((c) => !c.locked);
  const sortableIds = sortable.map((c) => c.key);

  function SortableItem({ col }: { col: { key: ColumnKey; label: string; locked?: boolean } }) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
      id: col.key,
      disabled: !!col.locked,
    });
    const style: React.CSSProperties = {
      transform: CSS.Transform.toString(transform),
      transition,
      opacity: isDragging ? 0.7 : 1,
      background: isDragging ? "#f3f4f6" : undefined,
    };
    return (
      <div ref={setNodeRef}>
        <SortableColumnRow
          col={col}
          visible={visible[col.key]}
          onToggle={onToggle}
          disabled={!!col.locked}
          listeners={listeners}
          attributes={attributes}
          isDragging={isDragging}
          style={style}
        />
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={event => {
        const { active, over } = event;
        if (active.id !== over?.id && over) {
          const oldIndex = sortableIds.indexOf(active.id as ColumnKey);
          const newIndex = sortableIds.indexOf(over.id as ColumnKey);
          const newOrder = arrayMove(sortableIds, oldIndex, newIndex);
          onOrderChange([...locked.map(c => c.key), ...newOrder]);
        }
      }}
    >
      {locked.map(col => (
        <SortableColumnRow
          key={col.key}
          col={col}
          visible={visible[col.key]}
          onToggle={onToggle}
          disabled={true}
        />
      ))}
      <SortableContext items={sortableIds} strategy={verticalListSortingStrategy}>
        {sortable.map(col => (
          <SortableItem key={col.key} col={col} />
        ))}
      </SortableContext>
    </DndContext>
  );
}

export function ColumnSettingsPanel({
  open,
  onOpenChange,
  visible,
  onToggle,
  onReset,
  density,
  onDensityChange,
  columnOrder,
  onColumnOrderChange,
  mode = "table",
  columns,
  onRequestModal,
}: Props) {
  // Use custom columns if provided (for Inbox), else default to Users columns
  const COLUMNS =
    columns ||
    [
      { key: "name", label: "Name", locked: true },
      { key: "email", label: "Email" },
      { key: "status", label: "Status" },
      { key: "role", label: "Role" },
      { key: "userGroups", label: "User groups" },
      { key: "capabilities", label: "Capabilities" },
      { key: "extension", label: "Primary extension" },
    ];

  const orderedColumns = columnOrder
    ? columnOrder.map(key => COLUMNS.find(c => c.key === key)!).filter(Boolean)
    : [];

  let content: React.ReactNode = null;
  if (mode === "setup") {
    content = <div>Setup content</div>;
  } else if (mode === "cart") {
    content = <div>Cart</div>;
  } else if (mode === "notifications") {
    content = <div>Notifications</div>;
  } else if (mode === "help") {
    content = <div>Help</div>;
  } else if (mode === "gopilot") {
    content = <div>GoPilot</div>;
  } else {
    content = (
      <div className="px-6 py-6 flex-1 overflow-y-auto">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-semibold">Modify table</h2>
          <button
            className="ml-2 p-1 rounded hover:bg-gray-100"
            aria-label="Close"
            onClick={() => onOpenChange(false)}
            type="button"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="mt-6">
          <div className="mb-5">
            <div className="text-xs font-semibold text-gray-600 mb-2">Display density</div>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="density"
                  checked={density === "comfortable"}
                  onChange={() => onDensityChange && onDensityChange("comfortable")}
                  className="accent-blue-600"
                />
                <span className="text-sm">Comfortable</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="density"
                  checked={density === "compact"}
                  onChange={() => onDensityChange && onDensityChange("compact")}
                  className="accent-blue-600"
                />
                <span className="text-sm">Compact</span>
              </label>
            </div>
          </div>
          <div className="mb-2 text-xs font-semibold text-gray-600">Column visibility</div>
          <div className="flex flex-col gap-1">
            {visible && onToggle && onColumnOrderChange && columnOrder && (
              <SortableColumnList
                columns={orderedColumns}
                visible={visible}
                onToggle={onToggle}
                onOrderChange={onColumnOrderChange}
              />
            )}
          </div>
          {onReset && (
            <Button
              variant="outline"
              className="mt-6 text-blue-700 border-blue-200 hover:bg-blue-50"
              onClick={onReset}
            >
              Reset
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={[
        "h-full bg-white dark:bg-[#23272c] flex flex-col relative",
        "transition-transform duration-300 ease-in-out",
        open ? "translate-x-0" : "translate-x-full",
        "border-0 shadow-none m-0 p-0",
      ].join(" ")}
      style={{
        width: 340,
        minWidth: 340,
        maxWidth: 340,
        willChange: "transform",
        pointerEvents: open ? "auto" : "none",
      }}
      aria-hidden={!open}
    >
      {content}
    </div>
  );
}