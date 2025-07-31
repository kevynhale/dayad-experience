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
import { ExportUsersModal } from "@/components/ExportUsersModal";

// --- Type definitions ---
type UsersProps = {
  sideNavExpanded: boolean;
};

type ColumnKey = "name" | "email" | "status" | "role" | "userGroups" | "capabilities" | "extension";
type SortDirection = "asc" | "desc";

// --- Constants ---
const PAGE_SIZE_OPTIONS = [25, 50, 100];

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

// --- Mock user data ---
const users = [
  {
    id: 1,
    name: "Alice Smith",
    email: "alice@example.com",
    status: "Active",
    role: "Admin",
    userGroups: "Group A",
    capabilities: "Voice, Video",
    extension: "1001",
  },
  {
    id: 2,
    name: "Bob Johnson",
    email: "bob@example.com",
    status: "Inactive",
    role: "User",
    userGroups: "Group B",
    capabilities: "Voice",
    extension: "1002",
  },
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

  const [panelOpen, setPanelOpen] = useState(false);

  const [visible, setVisible] = useState<Record<ColumnKey, boolean>>(DEFAULT_VISIBLE);
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [columnOrder, setColumnOrder] = useState<ColumnKey[]>(DEFAULT_ORDER);

  const [exportModalOpen, setExportModalOpen] = useState(false);

  useLayoutEffect(() => {
    if (headerRef.current) {
      setHeaderHeight(headerRef.current.offsetHeight);
    }
  }, [search, rowsPerPage, selected.length]);

  // Helper: handle select all
  const allVisibleIds = users.map((u) => u.id);
  const allSelected = selected.length === allVisibleIds.length && allVisibleIds.length > 0;
  const someSelected = selected.length > 0 && selected.length < allVisibleIds.length;

  function handleSelectAll(checked: boolean) {
    setSelected(checked ? allVisibleIds : []);
  }

  function handleSelectRow(id: number, checked: boolean) {
    setSelected((prev) =>
      checked ? [...prev, id] : prev.filter((sid) => sid !== id)
    );
  }

  // Table columns
  const columns: { key: ColumnKey; label: string }[] = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "status", label: "Status" },
    { key: "role", label: "Role" },
    { key: "userGroups", label: "User groups" },
    { key: "capabilities", label: "Capabilities" },
    { key: "extension", label: "Primary extension" },
  ];

  return (
    <div className="flex flex-col h-full relative">
      {/* Header */}
      <div ref={headerRef} className="bg-white px-6 pt-6 pb-4 border-b border-gray-200 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold flex-1">Users</h1>
          <Button
            variant="outline"
            className="flex items-center gap-2"
            onClick={() => setExportModalOpen(true)}
          >
            <Download className="w-4 h-4" />
            Export
          </Button>
          <Button
            variant="outline"
            className="flex items-center gap-2"
            onClick={() => setPanelOpen(true)}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Columns
          </Button>
          <Button
            variant="default"
            className="flex items-center gap-2 bg-black text-white"
          >
            <Plus className="w-4 h-4" />
            Add user
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search users"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </Button>
        </div>
      </div>
      {/* Table */}
      <div className="flex-1 overflow-auto bg-white px-6 py-4">
        <table className="min-w-full border rounded">
          <thead>
            <tr>
              <th className="border px-2 py-2 w-10">
                <SquareCheckbox
                  checked={allSelected}
                  indeterminate={someSelected}
                  onCheckedChange={(checked) => handleSelectAll(!!checked)}
                  aria-label="Select all"
                />
              </th>
              {columnOrder.filter((col) => visible[col]).map((col) => {
                const colObj = columns.find((c) => c.key === col);
                return (
                  <th key={col} className="border px-4 py-2 text-left capitalize">
                    {colObj?.label || col}
                  </th>
                );
              })}
              <th className="border px-2 py-2 w-10"></th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="border px-2 py-2">
                  <SquareCheckbox
                    checked={selected.includes(user.id)}
                    onCheckedChange={(checked) =>
                      handleSelectRow(user.id, !!checked)
                    }
                    aria-label={`Select user ${user.name}`}
                  />
                </td>
                {columnOrder.filter((col) => visible[col]).map((col) => (
                  <td key={col} className="border px-4 py-2">
                    {(user as any)[col]}
                  </td>
                ))}
                <td className="border px-2 py-2 text-center">
                  <Popover open={moreOpen === user.id} onOpenChange={(open) => setMoreOpen(open ? user.id : false)}>
                    <PopoverTrigger asChild>
                      <Button variant="ghost" size="icon" className="p-1">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent align="end" className="w-40 p-0">
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-100">Edit</button>
                      <button className="w-full text-left px-4 py-2 hover:bg-gray-100">Delete</button>
                    </PopoverContent>
                  </Popover>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Column Settings Panel */}
      <ColumnSettingsPanel
        open={panelOpen}
        onOpenChange={setPanelOpen}
        visible={visible}
        onToggle={(key) => setVisible((v) => ({ ...v, [key]: !v[key] }))}
        onReset={() => {
          setVisible(DEFAULT_VISIBLE);
          setDensity("comfortable");
          setColumnOrder(DEFAULT_ORDER);
        }}
        density={density}
        onDensityChange={setDensity}
        columnOrder={columnOrder}
        onColumnOrderChange={setColumnOrder}
      />
      {/* Export Users Modal */}
      <ExportUsersModal open={exportModalOpen} onOpenChange={setExportModalOpen} />
    </div>
  );
}