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
  ChevronDown,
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
import { UserType } from "@/pages/Users";

const STATUS_STYLES: Record<string, { bg: string }> = {
  "Active": { bg: "#eaf4ef" },
  "Inactive": { bg: "#f5f6f7" },
  "Invite sent": { bg: "#fff9e3" },
  "No products": { bg: "#fbeaec" },
};

const STATUS_LABELS = ["Active", "Inactive", "Invite sent", "No products"];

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

type UserTableProps = {
  users: UserType[];
  sideNavExpanded?: boolean;
  onOpenTablePanel?: (props: any) => void;
  roles: { name: string }[];
  setUsers: React.Dispatch<React.SetStateAction<UserType[]>>;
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

const FILTER_OPTIONS = [
  { label: "Products", value: "products" },
  { label: "Role", value: "role" },
  { label: "Status", value: "status" },
  { label: "User group", value: "userGroup" },
];

function UserTable({ users, sideNavExpanded = true, onOpenTablePanel, roles, setUsers }: UserTableProps) {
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

  // Role options: only roles from roles table
  const roleOptions = roles.map(r => r.name);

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
          <button
            className="text-black dark:text-white font-medium px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-[#23272c] transition"
            onClick={handleSelectAllCheckbox}
          >
            Select all {total}
          </button>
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

  // Role editing handler
  function handleRoleChange(userId: number, newRole: string) {
    setUsers(prev =>
      prev.map(u => (u.id === userId ? { ...u, role: newRole } : u))
    );
  }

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
              <h1 className="text-3xl font-bold text-black dark:text-white">Users</h1>
              <Button className="bg-black dark:bg-[#181c20] text-white hover:bg-gray-900 dark:hover:bg-[#23272c] flex items-center gap-2 px-4 py-2 rounded" size="sm">
                <Plus className="w-5 h-5 mr-1" />
                Add user
              </Button>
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
                  {paged.map((user) => (
                    <tr key={user.id} className="border-b border-gray-100 dark:border-[#23272c] hover:bg-gray-50 dark:hover:bg-[#23272c]">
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
                          return (
                            <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>
                              <div className="flex items-center gap-2">
                                <select
                                  className="border border-gray-300 dark:border-[#23272c] rounded px-2 py-1 text-sm bg-white dark:bg-[#23272c] text-gray-900 dark:text-white"
                                  value={user.role}
                                  onChange={e => handleRoleChange(user.id, e.target.value)}
                                >
                                  {roleOptions.map(role => (
                                    <option key={role} value={role}>{role}</option>
                                  ))}
                                </select>
                              </div>
                            </td>
                          );
                        }
                        if (colKey === "userGroups") {
                          return (
                            <td key={colKey} className={`${cellPad} ${rowPad}`}>
                              {user.userGroups.length > 0 ? (
                                <div className="flex flex-wrap gap-1">
                                  {user.userGroups.map((g) => (
                                    <Badge key={g} variant="secondary" className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300<dyad-write path="src/pages/RolesAndPermissions.tsx" description="Make user count for each role dynamic based on users table, and pass roles/users state to Users page.">
import React, { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
  DialogOverlay,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useNavigate, useLocation } from "react-router-dom";
import { Plus, SlidersHorizontal, Info } from "lucide-react";
import { RightPanel } from "@/components/RightPanel";
import UsersPage, { INITIAL_USERS, UserType } from "./Users";

const INITIAL_ROLES = [
  {
    name: "Super admin",
    system: true,
    description: "All permissions, including managing other admins.",
    permissions: [
      "manage_phone_system",
      "manage_licenses",
      "manage_users",
      "manage_user_product_settings",
      "manage_user_groups",
      "manage_device_groups",
      "manage_settings_templates",
      "access_user_history",
      "access_call_recordings",
      "access_invoices",
      "pay_invoices",
    ],
  },
  {
    name: "Admin",
    system: true,
    description: "All permissions, except managing other admins and managing billing information.",
    permissions: [],
  },
  {
    name: "Member",
    system: true,
    description: "End user. Cannot access admin console.",
    permissions: [],
  },
  {
    name: "[Migrated] - Supervisors",
    system: false,
    description: "-",
    permissions: [],
  },
];

type ColumnKey = "name" | "description" | "users";
const DEFAULT_VISIBLE: Record<ColumnKey, boolean> = {
  name: true,
  description: true,
  users: true,
};
const DEFAULT_ORDER: ColumnKey[] = ["name", "description", "users"];
const PANEL_WIDTH = 340;
const PAGE_SIZE_OPTIONS = [25, 50, 100];

const PERMISSIONS = [
  {
    key: "manage_phone_system",
    label: "Manage phone system",
    info: true,
    children: [
      {
        key: "manage_licenses",
        label: "Manage licenses",
        description: "Assign and revoke product licenses.",
      },
      {
        key: "manage_users",
        label: "Manage users",
        description: "Add, delete, and edit user details.",
        children: [
          {
            key: "manage_user_product_settings",
            label: "Manage user product settings",
            description: "Edit user product settings.",
          },
        ],
      },
      {
        key: "manage_user_groups",
        label: "Manage user groups",
        description: "Add, delete, and edit user groups.",
      },
      {
        key: "manage_device_groups",
        label: "Manage device groups",
        description: "Add, delete, and edit device groups.",
      },
      {
        key: "manage_settings_templates",
        label: "Manage settings templates",
        description: "Add, delete, and edit settings templates.",
        highlight: true,
      },
    ],
  },
  {
    key: "access_user_history",
    label: "Access user history, usage, and data",
    description: "View and export user history, usage and data.",
    children: [
      {
        key: "access_call_recordings",
        label: "Access call recordings",
        description: "View, listen, and export call recordings.",
      },
    ],
  },
  {
    key: "access_invoices",
    label: "Access invoices",
    description: "View invoices.",
    children: [
      {
        key: "pay_invoices",
        label: "Pay invoices",
        description: "Pay invoices.",
      },
    ],
  },
];

function PermissionRow({
  label,
  description,
  users,
  depth = 0,
  highlight = false,
  rowIndex,
}: {
  label: string;
  description?: string;
  users: number;
  depth?: number;
  highlight?: boolean;
  rowIndex: number;
}) {
  const indent = depth * 28;
  return (
    <tr
      className={`
        border-b border-gray-200 dark:border-[#23272c]
        transition-colors
        hover:bg-gray-100 dark:hover:bg-[#23272c]
        ${highlight ? "font-semibold" : ""}
      `}
      style={{ cursor: "default" }}
    >
      <td className="py-3 px-4 align-top" style={{ paddingLeft: 16 + indent, minWidth: 320 }}>
        <div className="flex flex-col">
          <span className={`text-base font-medium text-black dark:text-white`}>
            {label}
          </span>
          {description && (
            <span className="text-xs text-gray-500 dark:text-gray-400 font-normal mt-0.5">
              {description}
            </span>
          )}
        </div>
      </td>
      <td className="py-3 px-4 align-top text-right min-w-[80px]">
        <span className="text-base text-black dark:text-white">{users}</span>
      </td>
    </tr>
  );
}

function renderPermissionRows(
  permissions: any[],
  depth = 0,
  rowIndexStart = 0
): { rows: React.ReactNode[]; nextIndex: number } {
  let rows: React.ReactNode[] = [];
  let idx = rowIndexStart;
  for (const perm of permissions) {
    rows.push(
      <PermissionRow
        key={perm.label}
        label={perm.label}
        description={perm.description}
        users={perm.users}
        depth={depth}
        highlight={perm.highlight}
        rowIndex={idx}
      />
    );
    idx++;
    if (perm.children) {
      const child = renderPermissionRows(perm.children, depth + 1, idx);
      rows = rows.concat(child.rows);
      idx = child.nextIndex;
    }
  }
  return { rows, nextIndex: idx };
}

function getAllEnabledKeys(tree: any[], enabled: Record<string, boolean>): string[] {
  let keys: string[] = [];
  for (const perm of tree) {
    if (enabled[perm.key]) keys.push(perm.key);
    if (perm.children) {
      keys = keys.concat(getAllEnabledKeys(perm.children, enabled));
    }
  }
  return keys;
}

function AddRoleModal({
  open,
  onOpenChange,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onCreate: (name: string, permissions: string[]) => void;
}) {
  const [roleName, setRoleName] = useState("");
  const [enabled, setEnabled] = useState<Record<string, boolean>>({});

  function renderPermissionToggles(perms: any[], depth = 0) {
    return perms.map((perm) => {
      const hasChildren = Array.isArray(perm.children) && perm.children.length > 0;
      const toggleId = perm.key;
      return (
        <div
          key={toggleId}
          className="pb-4"
          style={{
            marginLeft: depth * 24,
            borderLeft: depth > 0 ? "2px solid #f3f4f6" : undefined,
            paddingLeft: depth > 0 ? 12 : 0,
          }}
        >
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-1">
                <span className={`text-base font-medium text-black`}>
                  {perm.label}
                </span>
                {perm.info && (
                  <Info className="w-4 h-4 text-gray-400 ml-1" />
                )}
              </div>
              {perm.description && (
                <div className="text-xs text-gray-500 font-normal mt-0.5">
                  {perm.description}
                </div>
              )}
            </div>
            <Switch
              checked={!!enabled[toggleId]}
              onCheckedChange={(v) =>
                setEnabled((prev) => ({ ...prev, [toggleId]: v }))
              }
              aria-label={`Enable ${perm.label}`}
            />
          </div>
          {hasChildren && (
            <div className="mt-2">
              {renderPermissionToggles(perm.children, depth + 1)}
            </div>
          )}
        </div>
      );
    });
  }

  function handleCancel() {
    setRoleName("");
    setEnabled({});
    onOpenChange(false);
  }

  function handleCreate() {
    const selectedPermissions = getAllEnabledKeys(PERMISSIONS, enabled);
    onCreate(roleName.trim(), selectedPermissions);
    setRoleName("");
    setEnabled({});
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogOverlay
        style={{
          background: "rgba(255,255,255,0.75)",
          backdropFilter: "blur(2px)",
          position: "fixed",
          inset: 0,
          zIndex: 50,
        }}
      />
      <DialogContent className="max-w-lg w-full">
        <DialogHeader>
          <DialogTitle>Add role</DialogTitle>
        </DialogHeader>
        <div className="mt-2">
          <label className="block text-sm font-medium text-black mb-1" htmlFor="role-name">
            Name
          </label>
          <Input
            id="role-name"
            placeholder="Enter a role name"
            value={roleName}
            onChange={e => setRoleName(e.target.value)}
            className="mb-4"
            autoFocus
          />
        </div>
        <div className="overflow-y-auto max-h-[55vh] pr-1">
          {renderPermissionToggles(PERMISSIONS)}
        </div>
        <DialogFooter className="mt-4 flex justify-end gap-2">
          <DialogClose asChild>
            <button
              type="button"
              className="px-4 py-2 rounded border border-gray-300 bg-white text-black font-medium hover:bg-gray-100"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </DialogClose>
          <button
            type="button"
            className={`px-4 py-2 rounded bg-black text-white font-medium ${roleName.trim() ? "hover:bg-gray-900" : "opacity-50 cursor-not-allowed"}`}
            disabled={!roleName.trim()}
            onClick={handleCreate}
          >
            Create role
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function RolesAndPermissions({
  sideNavExpanded = true,
}: {
  sideNavExpanded?: boolean;
}) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
  const navigate = useNavigate();
  const location = useLocation();

  // Roles and users state
  const [roles, setRoles] = useState(INITIAL_ROLES);
  const [users, setUsers] = useState<UserType[]>(INITIAL_USERS);

  // Tabs logic
  const tab =
    location.pathname.endsWith("/permissions") ? "permissions" : "roles";

  // Table columns config
  const columns = [
    { key: "name", label: "Role", locked: true },
    { key: "description", label: "Description" },
    { key: "users", label: "Users" },
  ] as { key: ColumnKey; label: string; locked?: boolean }[];

  // Filter roles by search
  const filteredRoles = roles.filter((role) =>
    role.name.toLowerCase().includes(search.toLowerCase())
  );

  // Calculate user count for each role
  const roleUserCounts: Record<string, number> = {};
  for (const role of roles) {
    roleUserCounts[role.name] = users.filter(u => u.role === role.name).length;
  }

  // Pagination
  const total = filteredRoles.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const paged = filteredRoles.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const [visible, setVisible] = useState<Record<ColumnKey, boolean>>(DEFAULT_VISIBLE);
  const [columnOrder, setColumnOrder] = useState<ColumnKey[]>([...DEFAULT_ORDER]);
  const [panelOpen, setPanelOpen] = useState(false);
  const [addRoleOpen, setAddRoleOpen] = useState(false);

  const tablePanelProps = {
    visible,
    onToggle: (key: ColumnKey) => {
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
    mode: "table" as const,
  };

  const PAGINATION_HEIGHT = 64;

  function handleAddRole(name: string, permissions: string[]) {
    setRoles((prev) => [
      ...prev,
      {
        name,
        system: false,
        description: "-",
        permissions,
      },
    ]);
  }

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white dark:bg-[#23272c] relative">
      <AddRoleModal open={addRoleOpen} onOpenChange={setAddRoleOpen} onCreate={handleAddRole} />
      <div className="flex flex-1 min-h-0 min-w-0 h-full relative" style={{ position: "relative" }}>
        <div
          className="flex flex-col flex-1 min-h-0 min-w-0 h-full"
          style={{
            marginRight: panelOpen ? PANEL_WIDTH : 0,
            transition: "margin-right 0.3s cubic-bezier(.4,1,.4,1)",
          }}
        >
          <div className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-white dark:bg-[#23272c] z-10" style={{ maxWidth: "100vw" }}>
            <div className="flex items-center justify-between mb-0 gap-4 flex-wrap max-w-full">
              <h1 className="text-3xl font-bold text-black dark:text-white">Roles &amp; permissions</h1>
              <button
                className="bg-black dark:bg-white text-white dark:text-black rounded px-4 py-2 text-base font-medium hover:bg-gray-900 dark:hover:bg-gray-200 transition flex items-center gap-2"
                type="button"
                onClick={() => setAddRoleOpen(true)}
              >
                <Plus className="w-5 h-5" />
                Create role
              </button>
            </div>
            <div className="mt-10" />
            <div className="flex items-end justify-between mb-0 w-full">
              <Tabs
                value={tab}
                onValueChange={(v) => {
                  if (v === "roles") navigate("/people/roles");
                  else navigate("/people/roles/permissions");
                }}
                className="w-full"
              >
                <div className="flex-1 flex items-end">
                  <TabsList
                    className="flex items-end bg-transparent px-0 mb-0 border-0 rounded-none"
                    style={{
                      boxShadow: "none",
                      borderRadius: 0,
                      paddingLeft: 0,
                      justifyContent: "flex-start",
                      gap: 0,
                      minHeight: 0,
                    }}
                  >
                    <TabsTrigger
                      value="roles"
                      className={`text-base font-medium px-0 py-3 mr-8 border-b-2 ${
                        tab === "roles"
                          ? "border-b-2 border-[#316be8] text-black dark:text-white"
                          : "border-b-2 border-transparent text-gray-500 dark:text-gray-400"
                      }`}
                      style={{
                        background: "transparent",
                        boxShadow: "none",
                        borderRadius: 0,
                        minWidth: 0,
                        transition: "color 0.15s",
                        zIndex: 10,
                      }}
                    >
                      User roles
                    </TabsTrigger>
                    <TabsTrigger
                      value="permissions"
                      className={`text-base font-medium px-0 py-3 border-b-2 ${
                        tab === "permissions"
                          ? "border-b-2 border-[#316be8] text-black dark:text-white"
                          : "border-b-2 border-transparent text-gray-500 dark:text-gray-400"
                      }`}
                      style={{
                        background: "transparent",
                        boxShadow: "none",
                        borderRadius: 0,
                        minWidth: 0,
                        transition: "color 0.15s",
                        zIndex: 10,
                      }}
                    >
                      Permissions
                    </TabsTrigger>
                  </TabsList>
                  <div className="flex-1" />
                  <a
                    href="#"
                    className="text-blue-700 dark:text-blue-400 text-base font-medium hover:underline flex items-center gap-1 mb-2"
                    style={{ whiteSpace: "nowrap" }}
                  >
                    Learn more about roles &amp; permissions
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" className="inline ml-1">
                      <path d="M18 13v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" stroke="#316be8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <polyline points="15 3 21 3 21 9" stroke="#316be8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <line x1="10" y1="14" x2="21" y2="3" stroke="#316be8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                </div>
              </Tabs>
            </div>
            <div
              style={{
                width: "100%",
                height: 1,
                background: "var(--tw-border-opacity,1) #e5e7eb",
                marginTop: 0,
                marginBottom: 0,
              }}
            />
          </div>
          <Tabs
            value={tab}
            onValueChange={(v) => {
              if (v === "roles") navigate("/people/roles");
              else navigate("/people/roles/permissions");
            }}
            className="w-full"
          >
            <TabsContent value="roles" className="pt-4 flex-1 flex flex-col">
              <div className="flex items-center mb-4 relative px-6">
                <div className="relative w-80">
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
                <div className="flex-1" />
                {sideNavExpanded && (
                  <button
                    type="button"
                    className="p-2 rounded hover:bg-gray-100 dark:hover:bg-[#23272c] transition"
                    aria-label="Modify table"
                    onClick={() => setPanelOpen(true)}
                  >
                    <SlidersHorizontal className="w-5 h-5 text-blue-700 dark:text-blue-400" />
                  </button>
                )}
              </div>
              <div
                className="flex-1 flex flex-col min-h-0 min-w-0 px-6 pb-6"
              >
                <div className="w-full overflow-hidden bg-white dark:bg-[#23272c] max-w-full min-h-0 flex-1 flex flex-col" style={{ minWidth: 400 }}>
                  <table className="w-full text-sm" style={{ minWidth: 700 }}>
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-[#23272c]">
                        {columnOrder.map((colKey) => {
                          if (!visible[colKey]) return null;
                          const col = columns.find(c => c.key === colKey)!;
                          return (
                            <th
                              key={colKey}
                              className="text-left font-bold py-3 px-4 bg-white dark:bg-[#23272c] text-black dark:text-white"
                            >
                              {col.label}
                            </th>
                          );
                        })}
                      </tr>
                    </thead>
                    <tbody>
                      {paged.map((role, idx) => (
                        <tr
                          key={role.name}
                          className={
                            "border-b last:border-b-0 border-gray-200 dark:border-[#23272c] transition-colors " +
                            "hover:bg-gray-100 dark:hover:bg-[#23272c]"
                          }
                          style={{ height: 56 }}
                        >
                          {columnOrder.map((colKey) => {
                            if (!visible[colKey]) return null;
                            if (colKey === "name") {
                              return (
                                <td key={colKey} className="py-3 px-4 min-w-[220px] align-middle">
                                  <div className="flex items-center gap-2 h-full">
                                    <span className="font-medium text-black dark:text-white">{role.name}</span>
                                    {role.system && (
                                      <span className="inline-block bg-gray-100 dark:bg-[#23272c] text-gray-700 dark:text-gray-300 text-xs font-medium rounded px-2 py-0.5 ml-1" style={{letterSpacing: 0}}>
                                        System
                                      </span>
                                    )}
                                  </div>
                                </td>
                              );
                            }
                            if (colKey === "description") {
                              return (
                                <td key={colKey} className="py-3 px-4 min-w-[320px] align-middle">
                                  <div className="flex items-center h-full">
                                    <span className="text-black dark:text-white">{role.description}</span>
                                  </div>
                                </td>
                              );
                            }
                            if (colKey === "users") {
                              return (
                                <td key={colKey} className="py-3 px-4 min-w-[80px] align-middle">
                                  <div className="flex items-center h-full">
                                    <span className="text-black dark:text-white">{roleUserCounts[role.name] || 0}</span>
                                  </div>
                                </td>
                              );
                            }
                            return null;
                          })}
                        </tr>
                      ))}
                      {paged.length === 0 && (
                        <tr>
                          <td colSpan={columnOrder.filter(k => visible[k]).length} className="text-center py-8 text-gray-400 dark:text-gray-500">
                            No roles found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                <div
                  className="sticky bottom-0 w-full z-40 bg-white dark:bg-[#23272c] border-t border-gray-200 dark:border-[#23272c] flex items-center justify-between mt-2 flex-wrap gap-2 px-0 py-3"
                  style={{
                    minHeight: PAGINATION_HEIGHT - 16,
                  }}
                >
                  <div className="flex items-center gap-2 pl-2">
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
                      : `${(page - 1) * rowsPerPage + 1}-${Math.min(pageCount, total)} of ${total}`}
                  </div>
                  <div className="flex items-center gap-1 pr-2">
                    <button
                      className="rounded-full text-black dark:text-white px-2 py-1 hover:bg-gray-100 dark:hover:bg-[#23272c] disabled:opacity-50"
                      disabled={page === 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      aria-label="Previous page"
                      type="button"
                    >
                      <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </button>
                    <span className="text-sm text-black dark:text-white">{`Page ${page}/${pageCount || 1}`}</span>
                    <button
                      className="rounded-full text-black dark:text-white px-2 py-1 hover:bg-gray-100 dark:hover:bg-[#23272c] disabled:opacity-50"
                      disabled={page === pageCount || pageCount === 0}
                      onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                      aria-label="Next page"
                      type="button"
                    >
                      <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </button>
                  </div>
                </div>
              </div>
              {/* Users table, pass roles and users state */}
              <UsersPage
                sideNavExpanded={sideNavExpanded}
                onOpenTablePanel={() => {}}
                roles={roles}
                setUsers={setUsers}
                users={users}
              />
            </TabsContent>
            <TabsContent value="permissions" className="min-h-0 min-w-0 px-6 pb-6 pt-0">
              <div style={{ height: 20 }} />
              <div className="w-full overflow-hidden bg-white dark:bg-[#23272c] max-w-full min-h-0 flex flex-col" style={{ minWidth: 400 }}>
                <table className="w-full text-sm" style={{ minWidth: 700 }}>
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-[#23272c]">
                      <th className="text-left font-bold py-3 px-4 bg-white dark:bg-[#23272c] text-black dark:text-white min-w-[320px]">
                        Permission
                      </th>
                      <th className="text-right font-bold py-3 px-4 bg-white dark:bg-[#23272c] text-black dark:text-white min-w-[80px]">
                        Users with permission
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {renderPermissionRows(PERMISSIONS).rows}
                  </tbody>
                </table>
              </div>
            </TabsContent>
          </Tabs>
        </div>
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            height: "100%",
            width: PANEL_WIDTH,
            minWidth: PANEL_WIDTH,
            maxWidth: PANEL_WIDTH,
            zIndex: 30,
            pointerEvents: panelOpen ? "auto" : "none",
            transition: "transform 0.3s cubic-bezier(.4,1,.4,1)",
            transform: panelOpen ? "translateX(0)" : `translateX(${PANEL_WIDTH}px)`,
            display: "flex",
          }}
        >
          <RightPanel
            type={panelOpen ? "table" : null}
            open={panelOpen}
            onClose={() => setPanelOpen(false)}
            tablePanelProps={tablePanelProps}
          />
        </div>
      </div>
    </div>
  );
}