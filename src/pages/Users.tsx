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
import { ColumnSettingsPanel } from "@/components/ColumnSettingsPanel";

// USERS array definition (sample data)
const USERS = [
  {
    id: 1,
    name: "Aaron Jones",
    email: "aaron.jones@logmein.com",
    status: "Inactive",
    role: "[Migrated] - Contact Center Access",
    userGroups: [],
    capabilities: [],
    extension: "0397",
    avatar: "",
  },
  {
    id: 2,
    name: "Adam Batchelder",
    email: "adam.batchelder@goto.com",
    status: "Active",
    role: "Super admin",
    userGroups: [],
    capabilities: [],
    extension: "",
    avatar: "",
  },
  {
    id: 3,
    name: "Adam Sisouphanh",
    email: "adam.sisouphanh@goto.com",
    status: "Inactive",
    role: "[Migrated] - Contact Center Access",
    userGroups: [],
    capabilities: [],
    extension: "",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 4,
    name: "Admin User",
    email: "g2c-boss-child-2@jedix.com",
    status: "Inactive",
    role: "Super admin",
    userGroups: [],
    capabilities: [],
    extension: "0404",
    avatar: "",
  },
  {
    id: 5,
    name: "Agent 10",
    email: "agentten@mailinator.com",
    status: "Invite sent",
    role: "Member",
    userGroups: [],
    capabilities: ["phone", "video", "monitor"],
    extension: "3010",
    avatar: "",
  },
  {
    id: 6,
    name: "Agent 9",
    email: "agentnine@mailinator.com",
    status: "Invite sent",
    role: "Member",
    userGroups: ["Support"],
    capabilities: ["phone", "video", "monitor"],
    extension: "3009",
    avatar: "",
  },
  {
    id: 7,
    name: "Agent Five",
    email: "agentfive@mailinator.com",
    status: "No products",
    role: "Member",
    userGroups: [],
    capabilities: [],
    extension: "",
    avatar: "",
  },
  {
    id: 8,
    name: "Agent Four",
    email: "agentfour@mailinator.net",
    status: "No products",
    role: "Member",
    userGroups: ["Admin Support"],
    capabilities: [],
    extension: "",
    avatar: "",
  },
  {
    id: 9,
    name: "Agent Two",
    email: "agenttwo@mailinator.net",
    status: "Invite sent",
    role: "Member",
    userGroups: ["Support"],
    capabilities: ["phone"],
    extension: "3002",
    avatar: "",
  },
  {
    id: 10,
    name: "Agent Three",
    email: "agentthree@mailinator.com",
    status: "No products",
    role: "Member",
    userGroups: ["Sales Support"],
    capabilities: [],
    extension: "",
    avatar: "",
  },
  {
    id: 11,
    name: "Agent 7",
    email: "agentseven@mailinator.com",
    status: "Invite sent",
    role: "Member",
    userGroups: [],
    capabilities: ["phone"],
    extension: "3007",
    avatar: "",
  },
  {
    id: 12,
    name: "Agent 11",
    email: "agenteleven@mailinator.com",
    status: "Invite sent",
    role: "[Migrated] - Supervisors",
    userGroups: ["Administrators"],
    capabilities: ["phone", "video", "monitor"],
    extension: "0234",
    avatar: "",
  },
];

type UsersProps = {
  sideNavExpanded: boolean;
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

function Users({ sideNavExpanded }: UsersProps) {
  const [selected, setSelected] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [nameSort, setNameSort] = useState<SortDirection>("asc");
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [moreOpen, setMoreOpen] = useState(false);

  // Column settings panel state
  const [panelOpen, setPanelOpen] = useState(false);
  const [visible, setVisible] = useState<Record<ColumnKey, boolean>>(DEFAULT_VISIBLE);
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [columnOrder, setColumnOrder] = useState<ColumnKey[]>(DEFAULT_ORDER);

  useLayoutEffect(() => {
    if (headerRef.current) {
      setHeaderHeight(headerRef.current.offsetHeight);
    }
  }, [search, rowsPerPage, selected.length]);

  // Filter
  const filtered = USERS.filter(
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

  const SIDENAV_WIDTH_EXPANDED = 176;
  const SIDENAV_WIDTH_COLLAPSED = 64;
  const TERTIARY_WIDTH = 256;
  const TABLE_PADDING = 24;
  const PANEL_WIDTH = 340;

  const sideNavWidth = sideNavExpanded ? SIDENAV_WIDTH_EXPANDED : SIDENAV_WIDTH_COLLAPSED;
  const panelWidth = panelOpen ? PANEL_WIDTH : 0;
  const tableMaxWidth = `calc(100vw - ${sideNavWidth + TERTIARY_WIDTH + TABLE_PADDING + panelWidth}px)`;

  // The columns to render, in the current order
  const orderedColumns: ColumnKey[] = columnOrder;

  // Selection bar actions (checkbox removed)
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
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            type="text"
            aria-label="Search"
          />
        </div>
        <span className="text-base text-black font-medium ml-2">{selected.length} selected</span>
        <div className="h-6 w-px bg-gray-200 mx-2" />
        <button
          className="text-base font-semibold text-black hover:underline"
          onClick={() => setSelected(sorted.map(u => u.id))}
          tabIndex={0}
          type="button"
        >
          Select all {total}
        </button>
        <button
          className="ml-2 text-base font-normal text-black hover:underline"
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
              <Button variant="ghost" size="icon" className="text-blue-700 hover:bg-blue-50" tabIndex={0}>
                <UsersIcon className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Add to user groups</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="text-blue-700 hover:bg-blue-50" tabIndex={0}>
                <Download className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Export selection</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="text-blue-700 hover:bg-blue-50" tabIndex={0}>
                <Trash2 className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Delete selection</TooltipContent>
          </Tooltip>
          <Popover open={moreOpen} onOpenChange={setMoreOpen}>
            <Tooltip>
              <PopoverTrigger asChild>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-blue-700 hover:bg-blue-50" tabIndex={0}>
                    <MoreVertical className="w-5 h-5" />
                  </Button>
                </TooltipTrigger>
              </PopoverTrigger>
              <TooltipContent>More actions</TooltipContent>
            </Tooltip>
            <PopoverContent align="end" className="w-64 p-0">
              <div className="py-2">
                {[
                  "Change settings",
                  "Add products",
                  "Remove products",
                  "Remove from user groups",
                  "Change role",
                  "Resend invitation",
                  "Reassign meetings",
                  "Suspend",
                ].map((item) => (
                  <button
                    key={item}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 text-base text-gray-900"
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
          <div className="h-6 w-px bg-gray-200 mx-2" />
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="text-blue-700 hover:bg-blue-50" tabIndex={0}>
                <Filter className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Filter</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-blue-700 hover:bg-blue-50"
                tabIndex={0}
                onClick={() => setPanelOpen(true)}
                aria-label="Modify table"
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

  // --- UPDATED ICON GROUP BELOW ---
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
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            type="text"
            aria-label="Search"
          />
        </div>
        <button
          className="text-black font-medium px-2 py-1 rounded hover:bg-gray-100 transition"
          onClick={handleSelectAllCheckbox}
        >
          Select all {total}
        </button>
      </div>
      <div className="flex-1" />
      {/* Icon group with divider and minimal padding */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="h-6 w-px bg-gray-200 mx-2" />
        <Button
          variant="ghost"
          size="icon"
          className="text-blue-600 hover:bg-transparent focus:bg-transparent p-0 m-0"
          style={{ minWidth: 32, minHeight: 32 }}
        >
          <Download className="w-6 h-6" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-blue-600 hover:bg-transparent focus:bg-transparent p-0 m-0"
          style={{ minWidth: 32, minHeight: 32 }}
        >
          <Filter className="w-6 h-6" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-blue-600 hover:bg-transparent focus:bg-transparent p-0 m-0"
          style={{ minWidth: 32, minHeight: 32 }}
          onClick={() => setPanelOpen(true)}
          aria-label="Modify table"
        >
          <SlidersHorizontal className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
  // --- END UPDATED ICON GROUP ---

  // Table row/column padding based on density
  const rowPad = density === "compact" ? "py-2" : "py-3";
  const cellPad = density === "compact" ? "px-2" : "px-2";

  return (
    <div className="flex flex-row h-full w-full items-stretch relative">
      <div className="flex-1 flex flex-col h-full min-w-0">
        <div
          ref={headerRef}
          className="flex flex-col gap-0 border-b border-gray-200 bg-white px-6"
        >
          <div className="flex items-center justify-between py-4">
            <h1 className="text-2xl font-bold text-black">Users</h1>
            <Button variant="default" className="flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Add user
            </Button>
          </div>
          <div className="mb-2">
            {selected.length > 0 ? selectionBar : defaultBar}
          </div>
        </div>
        <div
          className="overflow-x-auto flex-1 bg-white"
          style={{ maxWidth: tableMaxWidth }}
        >
          <table className="min-w-full border-separate border-spacing-0">
            <thead>
              <tr className="bg-gray-50">
                <th className="sticky left-0 z-10 bg-gray-50 border-b border-gray-200 px-4 py-2 text-left text-xs font-semibold text-gray-700">
                  <SquareCheckbox
                    checked={allSelected}
                    indeterminate={someSelected}
                    onCheckedChange={handleSelectAllCheckbox}
                    aria-label="Select all"
                  />
                </th>
                {orderedColumns.map(
                  (col) =>
                    visible[col] && (
                      <th
                        key={col}
                        className={`border-b border-gray-200 text-left text-xs font-semibold text-gray-700 ${cellPad} ${rowPad}`}
                      >
                        {col === "name" ? (
                          <button
                            className="flex items-center gap-1 font-semibold text-xs text-gray-700 hover:underline"
                            onClick={handleNameSort}
                          >
                            Name
                            {nameSort === "asc" ? (
                              <ArrowUp className="w-3 h-3" />
                            ) : (
                              <ArrowDown className="w-3 h-3" />
                            )}
                          </button>
                        ) : col === "userGroups" ? (
                          "User groups"
                        ) : col === "capabilities" ? (
                          "Capabilities"
                        ) : col === "extension" ? (
                          "Primary extension"
                        ) : (
                          col.charAt(0).toUpperCase() + col.slice(1)
                        )}
                      </th>
                    )
                )}
                <th className="border-b border-gray-200 px-4 py-2" />
              </tr>
            </thead>
            <tbody>
              {paged.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="sticky left-0 z-10 bg-white border-b border-gray-100 px-4 py-2">
                    <SquareCheckbox
                      checked={selected.includes(user.id)}
                      onCheckedChange={() => toggleSelect(user.id)}
                      aria-label={`Select ${user.name}`}
                    />
                  </td>
                  {orderedColumns.map(
                    (col) =>
                      visible[col] && (
                        <td
                          key={col}
                          className={`border-b border-gray-100 align-middle ${cellPad} ${rowPad} text-sm`}
                        >
                          {col === "name" ? (
                            <div className="flex items-center gap-2">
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
                              <span className="font-medium text-gray-900">
                                {user.name}
                              </span>
                            </div>
                          ) : col === "status" ? (
                            <Badge
                              variant={
                                user.status === "Active"
                                  ? "default"
                                  : user.status === "Invite sent"
                                  ? "secondary"
                                  : "outline"
                              }
                              className={
                                user.status === "Active"
                                  ? "bg-green-100 text-green-800 border-green-200"
                                  : user.status === "Invite sent"
                                  ? "bg-yellow-100 text-yellow-800 border-yellow-200"
                                  : "bg-gray-100 text-gray-600 border-gray-200"
                              }
                            >
                              {user.status}
                            </Badge>
                          ) : col === "userGroups" ? (
                            <div className="flex flex-wrap gap-1">
                              {user.userGroups && user.userGroups.length > 0
                                ? user.userGroups.map((g: string) => (
                                    <Badge
                                      key={g}
                                      variant="secondary"
                                      className="bg-blue-100 text-blue-800 border-blue-200"
                                    >
                                      {g}
                                    </Badge>
                                  ))
                                : <span className="text-gray-400">—</span>}
                            </div>
                          ) : col === "capabilities" ? (
                            <div className="flex gap-1">
                              {user.capabilities && user.capabilities.length > 0 ? (
                                <>
                                  {user.capabilities.includes("phone") && (
                                    <Phone className="w-4 h-4 text-blue-500" />
                                  )}
                                  {user.capabilities.includes("video") && (
                                    <Video className="w-4 h-4 text-purple-500" />
                                  )}
                                  {user.capabilities.includes("monitor") && (
                                    <Monitor className="w-4 h-4 text-green-500" />
                                  )}
                                </>
                              ) : (
                                <span className="text-gray-400">—</span>
                              )}
                            </div>
                          ) : col === "role" ? (
                            <span className="text-gray-700">{user.role}</span>
                          ) : col === "extension" ? (
                            user.extension ? (
                              <span className="text-gray-700">{user.extension}</span>
                            ) : (
                              <span className="text-gray-400">—</span>
                            )
                          ) : col === "email" ? (
                            <span className="text-gray-700">{user.email}</span>
                          ) : null}
                        </td>
                      )
                  )}
                  <td className="border-b border-gray-100 px-4 py-2 text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-gray-400 hover:text-blue-600"
                    >
                      <Info className="w-5 h-5" />
                    </Button>
                  </td>
                </tr>
              ))}
              {paged.length === 0 && (
                <tr>
                  <td colSpan={orderedColumns.length + 2} className="text-center py-12 text-gray-400">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-3 border-t border-gray-100 bg-white">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">
              Rows per page:
            </span>
            <select
              className="border border-gray-200 rounded px-2 py-1 text-sm"
              value={rowsPerPage}
              onChange={handleRowsPerPage}
            >
              {[10, 25, 50, 100].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
            <span className="text-sm text-gray-600 ml-4">
              {total === 0
                ? "0"
                : `${(page - 1) * rowsPerPage + 1}-${
                    Math.min(page * rowsPerPage, total)
                  }`}{" "}
              of {total}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-500"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ArrowUp className="w-4 h-4 rotate-90" />
            </Button>
            <span className="text-sm text-gray-600">
              Page {page} of {pageCount || 1}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-500"
              disabled={page === pageCount || pageCount === 0}
              onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
            >
              <ArrowDown className="w-4 h-4 rotate-90" />
            </Button>
          </div>
        </div>
      </div>
      {/* Only render the panel and reserve space when open */}
      {panelOpen && (
        <ColumnSettingsPanel
          open={panelOpen}
          onOpenChange={setPanelOpen}
          visible={visible}
          onToggle={handleToggleColumn}
          onReset={handleResetColumns}
          density={density}
          onDensityChange={setDensity}
          columnOrder={columnOrder}
          onColumnOrderChange={setColumnOrder}
        />
      )}
    </div>
  );
}

export default Users;