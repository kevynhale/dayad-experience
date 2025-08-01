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
function CapabilityIcon({ type }: { type: "phone" | "video" | "monitor" }) {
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
  const cellPad = density === "compact" ? "px-4" : "px-4";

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
              <table className="w-full text-sm border-t border-gray-200 dark:border-[#23272c]">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-[#23272c]">
                    {orderedColumns.map((colKey) => {
                      if (!visible[colKey]) return null;
                      if (colKey === "name") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[180px] font-bold bg-white dark:bg-[#23272c] border-0`}>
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
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[200px] font-bold bg-white dark:bg-[#23272c] border-0`}>Email</th>
                        );
                      }
                      if (colKey === "status") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[120px] font-bold bg-white dark:bg-[#23272c] border-0`}>
                            <div className="flex items-center gap-1">
                              <span className="font-bold">Status</span>
                              <Info className="w-4 h-4 text-gray-900 dark:text-gray-200" />
                            </div>
                          </th>
                        );
                      }
                      if (colKey === "role") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[180px] font-bold bg-white dark:bg-[#23272c] border-0`}>Role</th>
                        );
                      }
                      if (colKey === "userGroups") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[160px] font-bold bg-white dark:bg-[#23272c] border-0`}>User groups</th>
                        );
                      }
                      if (colKey === "capabilities") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[160px] font-bold bg-white dark:bg-[#23272c] border-0`}>Capabilities</th>
                        );
                      }
                      if (colKey === "extension") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[120px] font-bold bg-white dark:bg-[#23272c] border-0`}>Primary extension</th>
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
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                <div className="flex gap-2">
                                  {user.capabilities.length > 0
                                    ? user.capabilities.map((c) => (
                                        <span key={c}>{CAPABILITY_ICONS[c]}</span>
                                      ))
                                    : "-"}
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
        </To ensure all tables have a top border, thinner header border, and consistent padding/design, I will:

- Add `border-t border-gray-200 dark:border-[#23272c]` to all table elements.
- Change header rows to use only a thin bottom border: `border-b border-gray-200 dark:border-[#23272c]` (removing any double borders or thick lines).
- Standardize header cell padding to `py-3 px-4` and ensure all headers use `font-bold` and the same background.

I'll apply these changes to `UserTable.tsx`, `UserGroupsTable.tsx`, and `InboxTable.tsx` for a unified look.

---

**UserGroupsTable.tsx** (snippet for table header):

```tsx
<table className="w-full text-sm border-t border-gray-200 dark:border-[#23272c]">
  <thead>
    <tr className="border-b border-gray-200 dark:border-[#23272c]">
      {orderedColumns.map((colKey) => {
        if (!visible[colKey]) return null;
        // ...
        return (
          <th key={colKey} className="py-3 px-4 text-left font-bold bg-white dark:bg-[#23272c] border-0">
            {/* ... */}
          </th>
        );
      })}
      <th className="py-3 px-4 text-right min-w-[80px] bg-white dark:bg-[#23272c] border-0"></th>
    </tr>
  </thead>
```

---

**InboxTable.tsx** (snippet for table header):

```tsx
<table className="w-full text-sm border-t border-gray-200 dark:border-[#23272c]">
  <thead>
    <tr className="border-b border-gray-200 dark:border-[#23272c]">
      {columnOrder.map((colKey) => {
        if (!visible[colKey]) return null;
        return (
          <th key={colKey} className="py-3 px-4 text-left font-bold bg-white dark:bg-[#23272c] border-0">
            {/* ... */}
          </th>
        );
      })}
    </tr>
  </thead>
```

---

**UserTable.tsx** (already updated in previous message).

---

I will now update all three files accordingly.

---

<dyad-write path="src/components/UserGroupsTable.tsx" description="Add top border, unify header border thickness, and standardize table header padding/design for user groups table.">
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Plus, Download, SlidersHorizontal, ArrowUp, ArrowDown, ChevronRight, ChevronDown, Users, Trash2, MoreVertical } from "lucide-react";
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { RightPanel } from "@/components/RightPanel";
import { AddUserGroupModal } from "./AddUserGroupModal";

const GROUP_COLORS = [
  "#a3a3a3", "#60a5fa", "#fbbf24", "#34d399", "#f87171", "#f472b6", "#facc15", "#38bdf8", "#818cf8", "#fca5a5",
];

export type UserGroup = {
  id: number;
  name: string;
  members: number;
  managers: number;
  color: string;
  children?: UserGroup[];
  parentId?: number | null;
};

export const INITIAL_USER_GROUPS: UserGroup[] = [
  { id: 1, name: "Administrators", members: 28, managers: 0, color: GROUP_COLORS[0] },
  { id: 2, name: "Contact Center Access", members: 23, managers: 1, color: GROUP_COLORS[1] },
  { id: 3, name: "International Dialers", members: 2, managers: 0, color: GROUP_COLORS[2] },
  { id: 4, name: "Phone Support", members: 5, managers: 0, color: GROUP_COLORS[3] },
  { id: 5, name: "Supervisors", members: 13, managers: 0, color: GROUP_COLORS[4] },
  {
    id: 6,
    name: "Support",
    members: 10,
    managers: 1,
    color: GROUP_COLORS[5],
    children: [
      { id: 7, name: "Sales Support", members: 8, managers: 1, color: GROUP_COLORS[6], parentId: 6 },
      { id: 8, name: "Admin Support", members: 7, managers: 0, color: GROUP_COLORS[7], parentId: 6 },
    ],
  },
  { id: 9, name: "Test", members: 1, managers: 0, color: GROUP_COLORS[8] },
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

const PANEL_WIDTH = 340;
const PAGE_SIZE_OPTIONS = [25, 50, 100];
const DEFAULT_VISIBLE = { name: true, members: true, managers: true };
const DEFAULT_ORDER = ["name", "members", "managers"] as const;

export function UserGroupsTable() {
  const [groups, setGroups] = useState<UserGroup[]>(INITIAL_USER_GROUPS);
  const [selected, setSelected] = useState<number[]>([]);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [visible, setVisible] = useState<Record<string, boolean>>(DEFAULT_VISIBLE);
  const [columnOrder, setColumnOrder] = useState<string[]>([...DEFAULT_ORDER]);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // Flatten group tree for table rendering
  function flattenGroups(groups: UserGroup[], depth = 0, parentId: number | null = null) {
    let result: Array<{ group: UserGroup; depth: number }> = [];
    for (const group of groups) {
      if (group.parentId === parentId || (!group.parentId && parentId === null)) {
        result.push({ group, depth });
        if (expanded[group.id] && group.children) {
          result = result.concat(flattenGroups(group.children, depth + 1, group.id));
        }
      }
    }
    return result;
  }

  // Filtering and pagination
  const allGroupsFlat = flattenGroups(groups);
  const filtered = allGroupsFlat.filter(({ group }) =>
    group.name.toLowerCase().includes(search.toLowerCase())
  );
  const total = filtered.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const paged = filtered.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  // Selection logic
  const allSelected = paged.length > 0 && paged.every(({ group }) => selected.includes(group.id));
  const someSelected = paged.some(({ group }) => selected.includes(group.id)) && !allSelected;

  function toggleSelect(id: number) {
    setSelected(selected.includes(id) ? selected.filter((i) => i !== id) : [...selected, id]);
  }

  function handleSelectAllCheckbox() {
    if (allSelected || someSelected) {
      setSelected([]);
    } else {
      setSelected([...selected, ...paged.filter(({ group }) => !selected.includes(group.id)).map(({ group }) => group.id)]);
    }
  }

  function handleToggleExpand(id: number) {
    setExpanded((exp) => ({ ...exp, [id]: !exp[id] }));
  }

  function handleAddUserGroup(name: string, parentId: number | null) {
    const color = GROUP_COLORS[(groups.length + 1) % GROUP_COLORS.length];
    const newGroup: UserGroup = {
      id: Math.max(...groups.map((g) => g.id)) + 1,
      name,
      members: 0,
      managers: 0,
      color,
      parentId,
    };
    if (parentId) {
      setGroups((prev) =>
        prev.map((g) =>
          g.id === parentId
            ? {
                ...g,
                children: g.children ? [...g.children, newGroup] : [newGroup],
              }
            : g
        )
      );
    } else {
      setGroups((prev) => [...prev, newGroup]);
    }
  }

  // Table columns
  const orderedColumns = columnOrder;

  // Table top bar
  const defaultBar = (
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
            className="text-blue-700 dark:text-blue-400 p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
            aria-label="Modify table"
            onClick={() => setPanelOpen(true)}
          >
            <SlidersHorizontal className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );

  // Selection bar (not implemented for brevity)
  const selectionBar = defaultBar;

  // Table shift style for right panel
  const shiftStyle = {
    marginRight: panelOpen ? PANEL_WIDTH : 0,
    transition: "margin-right 0.3s cubic-bezier(.4,1,.4,1)",
  };

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white relative">
      <AddUserGroupModal
        open={addModalOpen}
        onOpenChange={setAddModalOpen}
        onSave={handleAddUserGroup}
        groups={groups}
      />
      <div
        className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-transparent z-10"
        style={{ maxWidth: "100vw", ...shiftStyle }}
      >
        <div className="flex items-center justify-between mb-4 gap-4 flex-wrap max-w-full">
          <h1 className="text-3xl font-bold text-black dark:text-white">User groups</h1>
          <Button
            className="bg-black dark:bg-[#181c20] text-white hover:bg-gray-900 dark:hover:bg-[#23272c] flex items-center gap-2 px-4 py-2 rounded"
            size="sm"
            onClick={() => setAddModalOpen(true)}
          >
            <Plus className="w-5 h-5 mr-1" />
            Add user group
          </Button>
        </div>
        {selected.length > 0 ? selectionBar : defaultBar}
      </div>
      <div
        className="flex flex-col flex-1 min-h-0 px-6 pb-6 min-w-0 transition-all duration-300 ease-in-out"
        style={{
          marginRight: panelOpen ? PANEL_WIDTH : 0,
        }}
      >
        <div className="flex-1 min-h-0 rounded overflow-x-auto w-full max-w-full min-w-0 bg-white dark:bg-[#23272c]">
          <table className="w-full text-sm border-t border-gray-200 dark:border-[#23272c]">
            <thead>
              <tr className="border-b border-gray-200 dark:border-[#23272c]">
                {orderedColumns.map((colKey) => {
                  if (!visible[colKey]) return null;
                  if (colKey === "name") {
                    return (
                      <th key={colKey} className="py-3 px-4 text-left min-w-[180px] font-bold bg-white dark:bg-[#23272c] border-0">Name</th>
                    );
                  }
                  if (colKey === "members") {
                    return (
                      <th key={colKey} className="py-3 px-4 text-left min-w-[120px] font-bold bg-white dark:bg-[#23272c] border-0">Members</th>
                    );
                  }
                  if (colKey === "managers") {
                    return (
                      <th key={colKey} className="py-3 px-4 text-left min-w-[120px] font-bold bg-white dark:bg-[#23272c] border-0">Managers</th>
                    );
                  }
                  return null;
                })}
                <th className="py-3 px-4 text-right min-w-[80px] bg-white dark:bg-[#23272c] border-0"></th>
              </tr>
            </thead>
            <tbody>
              {paged.length === 0 && (
                <tr>
                  <td colSpan={orderedColumns.length + 1} className="text-center py-8 text-gray-400 dark:text-gray-500">
                    No user groups found.
                  </td>
                </tr>
              )}
              {paged.map(({ group, depth }) => (
                <tr
                  key={group.id}
                  className={`border-b border-gray-100 dark:border-[#23272c] group hover:bg-gray-100 cursor-pointer`}
                  onMouseEnter={() => setHoveredRow(group.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                  style={{ background: hoveredRow === group.id ? "#f3f5f7" : undefined }}
                  onClick={() => navigate(`/people/groups/${group.id}`)}
                  tabIndex={0}
                >
                  {orderedColumns.map((colKey) => {
                    if (!visible[colKey]) return null;
                    if (colKey === "name") {
                      return (
                        <td key={colKey} className="px-4 py-3">
                          <div
                            className="flex items-center"
                            style={{
                              marginLeft: depth === 0 ? 0 : 32 + (depth - 1) * 24,
                            }}
                          >
                            {group.children && (
                              <button
                                type="button"
                                className="mr-1 p-0.5 rounded hover:bg-gray-100"
                                aria-label={expanded[group.id] ? "Collapse group" : "Expand group"}
                                onClick={e => {
                                  e.stopPropagation();
                                  handleToggleExpand(group.id);
                                }}
                                tabIndex={0}
                              >
                                {expanded[group.id] ? (
                                  <ChevronDown className="w-5 h-5 text-gray-700" />
                                ) : (
                                  <ChevronRight className="w-5 h-5 text-gray-700" />
                                )}
                              </button>
                            )}
                            <SquareCheckbox
                              checked={selected.includes(group.id)}
                              onCheckedChange={e => {
                                e.stopPropagation();
                                toggleSelect(group.id);
                              }}
                              aria-label={`Select ${group.name}`}
                              className="w-4 h-4 mr-2"
                              iconClassName="w-3 h-3"
                            />
                            <span
                              className="inline-flex items-center justify-center rounded-full font-bold text-white mr-2"
                              style={{
                                width: 32,
                                height: 32,
                                background: group.color,
                                fontSize: 15,
                                fontFamily: "sans-serif",
                                userSelect: "none",
                              }}
                              title={group.name}
                            >
                              {getInitials(group.name)}
                            </span>
                            <span className="font-medium text-black dark:text-white">{group.name}</span>
                          </div>
                        </td>
                      );
                    }
                    if (colKey === "members") {
                      return (
                        <td key={colKey} className="px-4 py-3 text-black dark:text-white">{group.members}</td>
                      );
                    }
                    if (colKey === "managers") {
                      return (
                        <td key={colKey} className="px-4 py-3 text-black dark:text-white">{group.managers}</td>
                      );
                    }
                    return null;
                  })}
                  <td className="px-4 py-3 text-right align-middle">
                    <div
                      className={`flex items-center gap-2 justify-end transition-opacity duration-150 ${
                        hoveredRow === group.id ? "opacity-100" : "opacity-0 pointer-events-none"
                      }`}
                      style={{ minWidth: 0 }}
                    >
                      <button
                        className="bg-white border border-gray-200 rounded p-1 hover:bg-gray-50"
                        title="Manage members"
                        type="button"
                        tabIndex={hoveredRow === group.id ? 0 : -1}
                        style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center" }}
                        onClick={e => e.stopPropagation()}
                      >
                        <Users className="w-5 h-5 text-blue-600" />
                      </button>
                      <button
                        className="bg-white border border-gray-200 rounded p-1 hover:bg-gray-50"
                        title="Export"
                        type="button"
                        tabIndex={hoveredRow === group.id ? 0 : -1}
                        style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center" }}
                        onClick={e => e.stopPropagation()}
                      >
                        <Download className="w-5 h-5 text-blue-600" />
                      </button>
                      <button
                        className="bg-white border border-gray-200 rounded p-1 hover:bg-gray-50"
                        title="Delete"
                        type="button"
                        tabIndex={hoveredRow === group.id ? 0 : -1}
                        style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center" }}
                        onClick={e => e.stopPropagation()}
                      >
                        <Trash2 className="w-5 h-5 text-blue-600" />
                      </button>
                      <button
                        className="bg-white border border-gray-200 rounded p-1 hover:bg-gray-50"
                        title="More"
                        type="button"
                        tabIndex={hoveredRow === group.id ? 0 : -1}
                        style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center" }}
                        onClick={e => e.stopPropagation()}
                      >
                        <MoreVertical className="w-5 h-5 text-blue-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="sticky bottom-0 left-0 right-0 bg-white dark:bg-[#23272c] border-t border-gray-200 dark:border-[#23272c] z-10 flex items-center justify-between mt-2 flex-wrap gap-2 px-0 py-3">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-300">Rows per page</span>
            <select
              className="border border-gray-300 dark:border-[#23272c] rounded px-2 py-1 text-sm bg-white dark:bg-[#23272c] text-gray-900 dark:text-white"
              value={rowsPerPage}
              onChange={e => {
                setRowsPerPage(Number(e.target.value));
                setPage(1);
              }}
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
      {/* RightPanel (not used, but included for completeness) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          height: "100%",
          width: PANEL_WIDTH,
          pointerEvents: panelOpen ? "auto" : "none",
          zIndex: 30,
          transition: "transform 0.3s cubic-bezier(.4,1,.4,1)",
          transform: panelOpen ? "translateX(0)" : `translateX(${PANEL_WIDTH}px)`,
          display: "flex",
        }}
      >
        <RightPanel
          type={panelOpen ? "table" : null}
          open={panelOpen}
          onClose={() => setPanelOpen(false)}
          tablePanelProps={{
            visible,
            onToggle: (key: any) => {
              if (key === "name") return;
              setVisible((v) => ({ ...v, [key]: !v[key] }));
            },
            onReset: () => {
              setVisible(DEFAULT_VISIBLE);
              setColumnOrder([...DEFAULT_ORDER]);
            },
            density: "comfortable",
            onDensityChange: () => {},
            columnOrder,
            onColumnOrderChange: setColumnOrder,
            mode: "table",
          }}
        />
      </div>
    </div>
  );
}