import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Download,
  Filter,
  Plus,
  RefreshCw,
  Phone,
  Video,
  Monitor,
  Users as UsersIcon,
  Trash2,
  MoreVertical,
  SlidersHorizontal,
} from "lucide-react";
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
import { ColumnSettingsPanel } from "@/components/ColumnSettingsPanel";
import { TablePageLayout } from "@/components/TablePageLayout";
import { DataTable, DataTableColumn } from "@/components/DataTable";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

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

export default function Users() {
  const [selected, setSelected] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
  const [nameSort, setNameSort] = useState<SortDirection>("asc");
  const [moreOpen, setMoreOpen] = useState(false);

  // Column settings panel state
  const [panelOpen, setPanelOpen] = useState(false);
  const [visible, setVisible] = useState<Record<ColumnKey, boolean>>(DEFAULT_VISIBLE);
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");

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
  }

  // Table columns
  const columns: DataTableColumn<typeof USERS[0]>[] = [
    {
      key: "name",
      label: "Name",
      minWidth: 180,
      sortable: true,
      render: (user) => (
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
      ),
    },
    visible.email && {
      key: "email",
      label: "Email",
      minWidth: 200,
      render: (user) => user.email,
    },
    visible.status && {
      key: "status",
      label: "Status",
      minWidth: 120,
      render: (user) => (
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold ${STATUS_COLORS[user.status] || "bg-gray-100 text-gray-700"}`}
        >
          {user.status}
          {STATUS_ICONS[user.status] || null}
        </span>
      ),
    },
    visible.role && {
      key: "role",
      label: "Role",
      minWidth: 180,
      render: (user) => user.role,
    },
    visible.userGroups && {
      key: "userGroups",
      label: "User groups",
      minWidth: 160,
      render: (user) =>
        user.userGroups.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {user.userGroups.map((g: string) => (
              <Badge key={g} variant="secondary" className="bg-gray-100 text-gray-700 font-normal">
                {g}
              </Badge>
            ))}
          </div>
        ) : (
          "-"
        ),
    },
    visible.capabilities && {
      key: "capabilities",
      label: "Capabilities",
      minWidth: 160,
      render: (user) => (
        <div className="flex gap-2">
          {user.capabilities.length > 0
            ? user.capabilities.map((c: string) => (
                <span key={c}>{CAPABILITY_ICONS[c]}</span>
              ))
            : "-"}
        </div>
      ),
    },
    visible.extension && {
      key: "extension",
      label: "Primary extension",
      minWidth: 120,
      render: (user) => user.extension || "-",
    },
  ].filter(Boolean) as DataTableColumn<typeof USERS[0]>[];

  // Action bar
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

  return (
    <TablePageLayout
      title="Users"
      actions={
        <Button className="bg-black text-white hover:bg-gray-900 flex items-center gap-2 px-4 py-2 rounded" size="sm">
          <Plus className="w-5 h-5 mr-1" />
          Add user
        </Button>
      }
      actionBar={selected.length > 0 ? selectionBar : defaultBar}
      rightPanel={
        <ColumnSettingsPanel
          open={panelOpen}
          onOpenChange={setPanelOpen}
          visible={visible}
          onToggle={handleToggleColumn}
          onReset={handleResetColumns}
          density={density}
          onDensityChange={setDensity}
        />
      }
      rightPanelOpen={panelOpen}
      panelWidth={340}
    >
      <div className="w-full max-w-full">
        <div
          className="flex-1 min-h-0 overflow-y-auto bg-white rounded w-full max-w-full"
          style={{
            transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
          }}
        >
          <DataTable
            columns={columns}
            rows={paged}
            rowKey={u => u.id}
            selected={selected}
            onSelect={setSelected}
            onToggleRow={toggleSelect}
            allSelected={allSelected}
            someSelected={someSelected}
            onSelectAll={handleSelectAllCheckbox}
            sortKey="name"
            sortDirection={nameSort}
            onSort={colKey => {
              if (colKey === "name") handleNameSort();
            }}
            density={density}
            emptyMessage="No users found."
          />
        </div>
        {/* Sticky Pagination */}
        <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-10 flex items-center justify-between mt-2 flex-wrap gap-2 px-0 py-3 w-full max-w-full">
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
    </TablePageLayout>
  );
}