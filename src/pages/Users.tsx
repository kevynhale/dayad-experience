This is not valid JSX and is causing the error.

**How to fix:**  
- Delete that line entirely.
- Make sure the code block for rendering user groups looks like this:

```tsx
{user.userGroups.length > 0 ? (
  <div className="flex flex-wrap gap-1">
    {user.userGroups.map((g) => (
      <Badge key={g} variant="secondary" className="bg-gray-100 text-gray-700 font-normal">
        {g}
      </Badge>
    ))}
  </div>
) : (
  "-"
)}
```

Here is the corrected file:

<dyad-write path="src/pages/Users.tsx" description="Remove stray dyad tag and fix JSX error in Users table.">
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

const USERS = [
  // ... (unchanged user data)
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

const STATUS_COLORS: Record<string, string> = {
  "Active": "bg-green-100 text-green-800",
  "Inactive": "bg-gray-100 text-gray-700",
  "Invite sent": "bg-yellow-100 text-yellow-800",
  "No products": "bg-rose-100 text-rose-800",
};

const STATUS_ICONS: Record<string, React.ReactNode> = {
  "Invite sent": <RefreshCw className="inline w-4 h-4 ml-1 text-blue-400" />,
};

const CAPABILITY_ICONS: Record<string, React.ReactNode> = {
  phone: <Phone className="w-5 h-5 text-green-500 bg-green-100 rounded p-0.5" />,
  video: <Video className="w-5 h-5 text-orange-500 bg-orange-100 rounded p-0.5" />,
  monitor: <Monitor className="w-5 h-5 text-blue-700 bg-blue-100 rounded p-0.5" />,
};

const PAGE_SIZE_OPTIONS = [25, 50, 100];

const SIDENAV_WIDTH_EXPANDED = 176;
const SIDENAV_WIDTH_COLLAPSED = 64;
const TERTIARY_WIDTH = 256;
const TABLE_PADDING = 24;
const PANEL_WIDTH = 340;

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

export default function Users({ sideNavExpanded }: UsersProps) {
  const [selected, setSelected] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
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
                {MORE_MENU_ITEMS.map((item) => (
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
      <div className="flex items-center gap-2 flex-shrink-0">
        <Button variant="ghost" size="icon" className="text-blue-700 hover:bg-blue-50">
          <Download className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-blue-700 hover:bg-blue-50">
          <Filter className="w-5 h-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-blue-700 hover:bg-blue-50"
          onClick={() => setPanelOpen(true)}
          aria-label="Modify table"
        >
          <SlidersHorizontal className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );

  // Table row/column padding based on density
  const rowPad = density === "compact" ? "py-2" : "py-3";
  const cellPad = density === "compact" ? "px-2" : "px-2";

  return (
    <div className="flex flex-row h-full w-full items-stretch relative">
      <div
        className="flex flex-col flex-1 min-h-0"
        style={{
          transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
          maxWidth: panelOpen ? `calc(100vw - ${PANEL_WIDTH}px)` : "100vw",
        }}
      >
        <div
          ref={headerRef}
          className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-transparent z-10"
          style={{ maxWidth: "100vw" }}
        >
          <div className="flex items-center justify-between mb-4 gap-4 flex-wrap max-w-full">
            <h1 className="text-3xl font-bold">Users</h1>
            <Button className="bg-black text-white hover:bg-gray-900 flex items-center gap-2 px-4 py-2 rounded" size="sm">
              <Plus className="w-5 h-5 mr-1" />
              Add user
            </Button>
          </div>
          <div className="mb-2 max-w-full">
            {selected.length > 0 ? selectionBar : defaultBar}
          </div>
        </div>
        <div className="flex flex-col flex-1 min-h-0 px-6 pb-6">
          <div
            className="flex-1 min-h-0 overflow-y-auto bg-white rounded"
            style={{
              maxWidth: tableMaxWidth,
              width: "100%",
              transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
            }}
          >
            <table className="min-w-[900px] w-full text-sm">
              <thead>
                <tr className="border-t border-b border-gray-200">
                  {orderedColumns.map((colKey) => {
                    if (!visible[colKey]) return null;
                    if (colKey === "name") {
                      return (
                        <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[180px] font-bold bg-white`}>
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
                                <ArrowUp className="w-4 h-4 text-gray-500" />
                              ) : (
                                <ArrowDown className="w-4 h-4 text-gray-500" />
                              )}
                            </button>
                            <span className="font-bold">Name</span>
                          </div>
                        </th>
                      );
                    }
                    if (colKey === "email") {
                      return (
                        <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[200px] font-bold bg-white`}>Email</th>
                      );
                    }
                    if (colKey === "status") {
                      return (
                        <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[120px] font-bold bg-white`}>
                          <div className="flex items-center gap-1">
                            <span className="font-bold">Status</span>
                            <Info className="w-4 h-4 text-gray-900" />
                          </div>
                        </th>
                      );
                    }
                    if (colKey === "role") {
                      return (
                        <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[180px] font-bold bg-white`}>Role</th>
                      );
                    }
                    if (colKey === "userGroups") {
                      return (
                        <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[160px] font-bold bg-white`}>User groups</th>
                      );
                    }
                    if (colKey === "capabilities") {
                      return (
                        <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[160px] font-bold bg-white`}>Capabilities</th>
                      );
                    }
                    if (colKey === "extension") {
                      return (
                        <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[120px] font-bold bg-white`}>Primary extension</th>
                      );
                    }
                    return null;
                  })}
                </tr>
              </thead>
              <tbody>
                {paged.map((user) => (
                  <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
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
                                <span className="font-medium">{user.name}</span>
                              </div>
                            </div>
                          </td>
                        );
                      }
                      if (colKey === "email") {
                        return <td key={colKey} className={`${cellPad} ${rowPad}`}>{user.email}</td>;
                      }
                      if (colKey === "status") {
                        return (
                          <td key={colKey} className={`${cellPad} ${rowPad}`}>
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold ${STATUS_COLORS[user.status] || "bg-gray-100 text-gray-700"}`}
                            >
                              {user.status}
                              {STATUS_ICONS[user.status] || null}
                            </span>
                          </td>
                        );
                      }
                      if (colKey === "role") {
                        return <td key={colKey} className={`${cellPad} ${rowPad}`}>{user.role}</td>;
                      }
                      if (colKey === "userGroups") {
                        return (
                          <td key={colKey} className={`${cellPad} ${rowPad}`}>
                            {user.userGroups.length > 0 ? (
                              <div className="flex flex-wrap gap-1">
                                {user.userGroups.map((g) => (
                                  <Badge key={g} variant="secondary" className="bg-gray-100 text-gray-700 font-normal">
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
                        return <td key={colKey} className={`${cellPad} ${rowPad}`}>{user.extension || "-"}</td>;
                      }
                      return null;
                    })}
                  </tr>
                ))}
                {paged.length === 0 && (
                  <tr>
                    <td colSpan={orderedColumns.length} className="text-center py-8 text-gray-400">
                      No users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {/* Sticky Pagination */}
          <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-10 flex items-center justify-between mt-2 flex-wrap gap-2 px-0 py-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Rows per page</span>
              <select
                className="border border-gray-300 rounded px-2 py-1 text-sm"
                value={rowsPerPage}
                onChange={handleRowsPerPage}
              >
                {PAGE_SIZE_OPTIONS.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
            <div className="text-sm text-gray-600">
              {total === 0
                ? "0"
                : `${(page - 1) * rowsPerPage + 1}-${Math.min(page * rowsPerPage, total)} of ${total}`}
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full"
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Button>
              <span className="text-sm">{`Page ${page}/${pageCount || 1}`}</span>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full"
                disabled={page === pageCount || pageCount === 0}
                onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
              >
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Button>
            </div>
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