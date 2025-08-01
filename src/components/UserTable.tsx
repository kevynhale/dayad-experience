import React, { useState, useRef, useLayoutEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Download,
  Filter,
  Plus,
  Info,
  RefreshCw,
  Phone,
  Video,
  Monitor,
  Users as UsersIcon,
  Trash2,
  MoreVertical,
  SlidersHorizontal,
  ArrowUp,
  ArrowDown,
  Minus,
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

// Status badge color and style mapping
const STATUS_STYLES: Record<string, { bg: string }> = {
  "Active": { bg: "#eaf4ef" },
  "Inactive": { bg: "#f5f6f7" },
  "Invite sent": { bg: "#fff9e3" },
  "No products": { bg: "#fbeaec" },
};

const STATUS_LABELS = ["Active", "Inactive", "Invite sent", "No products"];

// Custom capability icon wrappers to match screenshot style
function CapabilityIcon({ type }: { type: "phone" | "video" | "monitor" | "call" }) {
  let bg = "";
  let icon = null;
  if (type === "phone") {
    bg = "bg-[#19a463]";
    icon = <Phone className="w-5 h-5 text-white" />;
  } else if (type === "video") {
    bg = "bg-[#f7931d]";
    icon = <Video className="w-5 h-5 text-white" />;
  } else if (type === "monitor") {
    bg = "bg-[#38649a]";
    icon = <Monitor className="w-5 h-5 text-white" />;
  } else if (type === "call") {
    bg = "bg-[#5b6bfa]";
    icon = (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
        <rect width="20" height="20" rx="4" fill="#5b6bfa"/>
        <path d="M7 8.5C7 12.09 9.91 15 13.5 15H15V13.5C15 13.22 14.78 13 14.5 13H13.5C12.12 13 11 11.88 11 10.5V9.5C11 9.22 10.78 9 10.5 9H9C8.72 9 8.5 8.78 8.5 8.5V7H7V8.5Z" fill="white"/>
      </svg>
    );
  }
  return (
    <span
      className={`inline-flex items-center justify-center rounded-md ${bg}`}
      style={{
        width: 32,
        height: 32,
        minWidth: 32,
        minHeight: 32,
        marginRight: 4,
      }}
    >
      {icon}
    </span>
  );
}

const CAPABILITY_ICONS: Record<string, React.ReactNode> = {
  phone: <CapabilityIcon type="phone" />,
  video: <CapabilityIcon type="video" />,
  monitor: <CapabilityIcon type="monitor" />,
  call: <CapabilityIcon type="call" />,
};

const PAGE_SIZE_OPTIONS = [25, 50, 100];

const MORE_MENU_ITEMS = [
  "Change settings",
  "Add products",
  "Remove products",
  "Remove from user groups",
  "Change role",
  "Resend invitation",
  "Reassign meetings",
  "Suspend",
];

type User = {
  id: number;
  name: string;
  email: string;
  status: string;
  role: string;
  userGroups: string[];
  products: string[];
  capabilities: string[];
  extension: string;
  avatar: string;
};

type SortDirection = "asc" | "desc";
type ColumnKey = "name" | "email" | "status" | "role" | "userGroups" | "capabilities" | "extension";

const DEFAULT_VISIBLE: Record<ColumnKey, boolean> = {
  name: true,
  email: true,
  status: true,
  role: true,
  userGroups: true,
  capabilities: true,
  extension: true,
};

const DEFAULT_ORDER: ColumnKey[] = [
  "name",
  "email",
  "status",
  "role",
  "userGroups",
  "capabilities",
  "extension",
];

type UserTableProps = {
  users: User[];
  sideNavExpanded?: boolean;
  onOpenTablePanel?: (props: {
    visible: Record<ColumnKey, boolean>;
    onToggle: (key: ColumnKey) => void;
    onReset: () => void;
    density: "comfortable" | "compact";
    onDensityChange: (d: "comfortable" | "compact") => void;
    columnOrder: ColumnKey[];
    onColumnOrderChange: (order: ColumnKey[]) => void;
  }) => void;
  roles?: { name: string }[];
  setUsers?: (users: User[]) => void;
  onRowClick?: (user: User) => void;
  hideTitle?: boolean;
  hideAddButton?: boolean;
};

const FILTER_OPTIONS = [
  { label: "Products", value: "products" },
  { label: "Role", value: "role" },
  { label: "Status", value: "status" },
  { label: "User group", value: "userGroup" },
];

function UserTable({
  users,
  sideNavExpanded = true,
  onOpenTablePanel,
  onRowClick,
  hideTitle = false,
  hideAddButton = false,
}: UserTableProps) {
  const [selected, setSelected] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
  const [nameSort, setNameSort] = useState<SortDirection>("asc");
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [moreOpen, setMoreOpen] = useState(false);

  // Column settings panel state
  const [visible, setVisible] = useState<Record<ColumnKey, boolean>>(DEFAULT_VISIBLE);
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [columnOrder, setColumnOrder] = useState<ColumnKey[]>(DEFAULT_ORDER);

  // Filter bar state
  const [filterBarOpen, setFilterBarOpen] = useState(false);
  const [filterPopoverOpen, setFilterPopoverOpen] = useState(false);

  useLayoutEffect(() => {
    if (headerRef.current) {
      setHeaderHeight(headerRef.current.offsetHeight);
    }
  }, [search, rowsPerPage, selected.length]);

  // Filter
  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  // Sort by name
  const sorted = [...filtered].sort((a, b) => {
    if (a.name === b.name) return 0;
    if (nameSort === "asc") {
      return a.name.localeCompare(b.name);
    } else {
      return b.name.localeCompare(a.name);
    }
  });

  const total = sorted.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const paged = sorted.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const allSelected = paged.length > 0 && paged.every((u) => selected.includes(u.id));
  const someSelected = paged.some((u) => selected.includes(u.id)) && !allSelected;

  // Select-all checkbox logic:
  function handleSelectAllCheckbox() {
    if (allSelected || someSelected) {
      setSelected([]);
    } else {
      setSelected([...selected, ...paged.filter((u) => !selected.includes(u.id)).map((u) => u.id)]);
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

  function handleToggleColumn(key: ColumnKey) {
    if (key === "name") return; // Name is always visible
    setVisible((v) => ({ ...v, [key]: !v[key] }));
  }

  function handleResetColumns() {
    setVisible(DEFAULT_VISIBLE);
    setDensity("comfortable");
    setColumnOrder(DEFAULT_ORDER);
  }

  // The columns to render, in the current order
  const orderedColumns: ColumnKey[] = columnOrder;

  // Table row/column padding based on density
  const rowPad = density === "compact" ? "py-2" : "py-3";
  const cellPad = density === "compact" ? "px-2" : "px-2";

  // Selection bar actions (checkbox removed)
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
          onClick={() => setSelected(sorted.map(u => u.id))}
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
            <TooltipContent>Add to user groups</TooltipContent>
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
                      onDensityChange: setDensity,
                      columnOrder,
                      onColumnOrderChange: setColumnOrder,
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

  // --- CLEANED UP ICON GROUP FOR DEFAULT BAR ---
  const defaultBar = (
    <div className="flex flex-col w-full">
      <div className="flex items-center w-full min-h-[40px]">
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
          {!hideAddButton && (
            <button
              className="text-black dark:text-white font-medium px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-[#23272c] transition"
              onClick={handleSelectAllCheckbox}
            >
              Select all {total}
            </button>
          )}
        </div>
        <div className="flex-1" />
        {/* Divider to the left of the icon group */}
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
                    onDensityChange: setDensity,
                    columnOrder,
                    onColumnOrderChange: setColumnOrder,
                  });
                }
              }}
            >
              <SlidersHorizontal className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
      {/* Padding and border between search row and filter bar */}
      {filterBarOpen && (
        <div className="pt-2">
          <div className="border-t border-gray-200 dark:border-[#23272c]" />
        </div>
      )}
      {/* Animated filter bar, more compact */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out`}
        style={{
         maxHeight: filterBarOpen ? 52 : 0, // slightly increased for more top padding
          opacity: filterBarOpen ? 1 : 0,
        }}
      >
        <div className="flex items-center px-0 pt-3 pb-1">
          {/* If filterPopoverOpen, show minus button and popover, else show add filter button */}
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
                        // For now, just close the popover on click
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
  );
  // --- END CLEANUP ---

  return (
    <div className="flex flex-row h-full w-full items-stretch relative min-w-0">
      <div className="relative flex-1 min-w-0 h-full">
        <div
          className="flex flex-col min-h-0 min-w-0 h-full transition-all duration-300 ease-in-out"
        >
          <div
            ref={headerRef}
            className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-transparent z-10"
            style={{ maxWidth: "100vw" }}
          >
            <div className="flex items-center justify-between mb-4 gap-4 flex-wrap max-w-full">
              {!hideTitle && (
                <h1 className="text-3xl font-bold text-black dark:text-white">Users</h1>
              )}
              {!hideAddButton && (
                <Button className="bg-black dark:bg-[#181c20] text-white hover:bg-gray-900 dark:hover:bg-[#23272c] flex items-center gap-2 px-4 py-2 rounded" size="sm">
                  <Plus className="w-5 h-5 mr-1" />
                  Add user
                </Button>
              )}
            </div>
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
              <table className="w-full text-sm" style={{ minWidth: 900 }}>
                <thead>
                  <tr className="border-t border-b border-gray-200 dark:border-[#23272c]">
                    {orderedColumns.map((colKey) => {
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
                      if (colKey === "email") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[200px] font-bold bg-white dark:bg-[#23272c]`}>Email</th>
                        );
                      }
                      if (colKey === "status") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[120px] font-bold bg-white dark:bg-[#23272c]`}>
                            <div className="flex items-center gap-1">
                              <span className="font-bold">Status</span>
                              <Info className="w-4 h-4 text-gray-900 dark:text-gray-200" />
                            </div>
                          </th>
                        );
                      }
                      if (colKey === "role") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[180px] font-bold bg-white dark:bg-[#23272c]`}>Role</th>
                        );
                      }
                      if (colKey === "userGroups") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[160px] font-bold bg-white dark:bg-[#23272c]`}>User groups</th>
                        );
                      }
                      if (colKey === "capabilities") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[160px] font-bold bg-white dark:bg-[#23272c]`}>Capabilities</th>
                        );
                      }
                      if (colKey === "extension") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[120px] font-bold bg-white dark:bg-[#23272c]`}>Primary extension</th>
                        );
                      }
                      return null;
                    })}
                  </tr>
                </thead>
                <tbody>
                  {paged.map((user) => {
                    // If onRowClick is provided, make the row clickable
                    const clickable = typeof onRowClick === "function";
                    return (
                      <tr
                        key={user.id}
                        className={
                          "border-b border-gray-100 dark:border-[#23272c] hover:bg-gray-50 dark:hover:bg-[#23272c]" +
                          (clickable ? " cursor-pointer transition" : "")
                        }
                        onClick={clickable ? () => onRowClick(user) : undefined}
                        tabIndex={clickable ? 0 : undefined}
                        style={clickable ? { userSelect: "none" } : undefined}
                      >
                        {orderedColumns.map((colKey) => {
                          if (!visible[colKey]) return null;
                          if (colKey === "name") {
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                <div className="flex items-center gap-2">
                                  <SquareCheckbox
                                    checked={selected.includes(user.id)}
                                    onCheckedChange={() => toggleSelect(user.id)}
                                    aria-label={`Select ${user.name}`}
                                    className="w-4 h-4"
                                    iconClassName="w-3 h-3"
                                    onClick={e => e.stopPropagation()}
                                  />
                                  <div className="flex items-center gap-3">
                                    <Avatar className="w-8 h-8">
                                      {user.avatar ? (
                                        <AvatarImage src={user.avatar} alt={user.name} />
                                      ) : (
                                        <AvatarFallback>
                                          {user.name
                                            .split(" ")
                                            .map((n) => n[0])
                                            .join("")
                                            .slice(0, 2)
                                            .toUpperCase()}
                                        </AvatarFallback>
                                      )}
                                    </Avatar>
                                    <span className="font-medium text-black dark:text-white">{user.name}</span>
                                  </div>
                                </div>
                              </td>
                            );
                          }
                          if (colKey === "email") {
                            return <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>{user.email}</td>;
                          }
                          if (colKey === "status") {
                            // All status text is dark gray, no line break for Invite sent
                            const style = STATUS_STYLES[user.status] || { bg: "#f5f6f7" };
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                <div className="flex items-center gap-2 whitespace-nowrap">
                                  <span
                                    className="rounded-full font-medium text-xs"
                                    style={{
                                      background: style.bg,
                                      color: "#222",
                                      padding: "4px 16px",
                                      display: "inline-block",
                                      minWidth: 0,
                                      border: "none",
                                      letterSpacing: 0,
                                      lineHeight: "20px",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    {user.status}
                                  </span>
                                  {user.status === "Invite sent" && (
                                    <button
                                      type="button"
                                      className="ml-1 p-0.5"
                                      aria-label="Resend invitation"
                                      style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        background: "none",
                                        border: "none",
                                        cursor: "pointer",
                                        verticalAlign: "middle",
                                      }}
                                      onClick={e => e.stopPropagation()}
                                    >
                                      <RefreshCw
                                        className="w-4 h-4"
                                        style={{
                                          color: "#316be8",
                                          marginLeft: 0,
                                          marginRight: 0,
                                          verticalAlign: "middle",
                                        }}
                                      />
                                    </button>
                                  )}
                                </div>
                              </td>
                            );
                          }
                          if (colKey === "role") {
                            return <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>{user.role}</td>;
                          }
                          if (colKey === "userGroups") {
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                {user.userGroups.length > 0 ? (
                                  <div className="flex flex-wrap gap-1">
                                    {user.userGroups.map((g) => (
                                      <Badge key={g} variant="secondary" className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-normal">
                                        {g}
                                      </Badge>
                                    ))}
                                  </div>
                                ) : (
                                  "-"
                                )}
                              </td>
                            );
                          }
                          if (colKey === "capabilities") {
                            // Only show capabilities if user has a product assigned
                            if (!user.products || user.products.length === 0 || !user.capabilities || user.capabilities.length === 0) {
                              return (
                                <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                  <span className="text-gray-400">-</span>
                                </td>
                              );
                            }
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                <div className="flex gap-2">
                                  {user.capabilities.map((c) => (
                                    <span key={c}>{CAPABILITY_ICONS[c]}</span>
                                  ))}
                                </div>
                              </td>
                            );
                          }
                          if (colKey === "extension") {
                            return <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>{user.extension || "-"}</td>;
                          }
                          return null;
                        })}
                      </tr>
                    );
                  })}
                  {paged.length === 0 && (
                    <tr>
                      <td colSpan={orderedColumns.length} className="text-center py-8 text-gray-400 dark:text-gray-500">
                        No users found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            {/* Sticky Pagination */}
            <div className="sticky bottom-0 left-0 right-0 bg-white dark:bg-[#23272c] border-t border-gray-200 dark:border-[#23272c] z-10 flex items-center justify-between mt-2 flex-wrap gap-2 px-0 py-3">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 dark:text-gray-300">Rows per page</span>
                <select
                  className="border border-gray-300 dark:border-[#23272c] rounded px-2 py-1 text-sm bg-white dark:bg-[#23272c] text-gray-900 dark:text-white"
                  value={rowsPerPage}
                  onChange={handleRowsPerPage}
                >
                  {PAGE_SIZE_OPTIONS.map((n) => (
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

export { UserTable };
export default UserTable;