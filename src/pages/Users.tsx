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

// Dummy data for demonstration
const USERS = [
  {
    id: "1",
    name: "Alice Johnson",
    email: "alice@example.com",
    status: "Active",
    role: "Admin",
    userGroups: ["Sales"],
    capabilities: ["Phone", "Video"],
    extension: "1001",
    avatar: "https://randomuser.me/api/portraits/women/1.jpg",
  },
  {
    id: "2",
    name: "Bob Smith",
    email: "bob@example.com",
    status: "Inactive",
    role: "User",
    userGroups: ["Support"],
    capabilities: ["Phone"],
    extension: "1002",
    avatar: "https://randomuser.me/api/portraits/men/2.jpg",
  },
  {
    id: "3",
    name: "Carol Lee",
    email: "carol@example.com",
    status: "Active",
    role: "Manager",
    userGroups: ["Sales", "Support"],
    capabilities: ["Phone", "Monitor"],
    extension: "1003",
    avatar: "https://randomuser.me/api/portraits/women/3.jpg",
  },
];

const STATUS_COLORS: Record<string, string> = {
  Active: "bg-green-100 text-green-800",
  Inactive: "bg-gray-100 text-gray-800",
};

const PAGE_SIZE_OPTIONS = [5, 10, 25, 50];

const ALL_COLUMNS = [
  { key: "name", label: "Name", locked: true },
  { key: "email", label: "Email" },
  { key: "status", label: "Status" },
  { key: "role", label: "Role" },
  { key: "userGroups", label: "User groups" },
  { key: "capabilities", label: "Capabilities" },
  { key: "extension", label: "Primary extension" },
] as const;

type ColumnKey = typeof ALL_COLUMNS[number]["key"];

export default function Users() {
  // State for column visibility
  const [visible, setVisible] = useState<Record<ColumnKey, boolean>>({
    name: true,
    email: true,
    status: true,
    role: true,
    userGroups: true,
    capabilities: true,
    extension: true,
  });

  // State for display density
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");

  // State for right panel (column settings)
  const [panelOpen, setPanelOpen] = useState(false);

  // State for selection
  const [selected, setSelected] = useState<string[]>([]);

  // State for sorting
  const [nameSort, setNameSort] = useState<"asc" | "desc">("asc");

  // State for pagination
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);

  // Filtered and sorted users
  const sorted = [...USERS].sort((a, b) => {
    if (nameSort === "asc") {
      return a.name.localeCompare(b.name);
    }
    return b.name.localeCompare(a.name);
  });

  const total = sorted.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const paged = sorted.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  // Columns for DataTable
  const columns: DataTableColumn<typeof USERS[0]>[] = ALL_COLUMNS.filter(col => visible[col.key]).map(col => {
    if (col.key === "name") {
      return {
        ...col,
        minWidth: 180,
        sortable: true,
        render: (row) => (
          <div className="flex items-center gap-2">
            <Avatar className="w-7 h-7">
              <AvatarImage src={row.avatar} alt={row.name} />
              <AvatarFallback>{row.name[0]}</AvatarFallback>
            </Avatar>
            <span className="font-medium">{row.name}</span>
          </div>
        ),
      };
    }
    if (col.key === "status") {
      return {
        ...col,
        minWidth: 100,
        render: (row) => (
          <span className={`px-2 py-1 rounded text-xs font-semibold ${STATUS_COLORS[row.status] || ""}`}>
            {row.status}
          </span>
        ),
      };
    }
    if (col.key === "userGroups") {
      return {
        ...col,
        minWidth: 120,
        render: (row) => (
          <div className="flex flex-wrap gap-1">
            {row.userGroups.map((g: string) => (
              <Badge key={g} variant="secondary" className="text-xs">{g}</Badge>
            ))}
          </div>
        ),
      };
    }
    if (col.key === "capabilities") {
      return {
        ...col,
        minWidth: 120,
        render: (row) => (
          <div className="flex flex-wrap gap-1">
            {row.capabilities.map((c: string) => {
              if (c === "Phone") return <Phone key={c} className="w-4 h-4 text-blue-500" title="Phone" />;
              if (c === "Video") return <Video key={c} className="w-4 h-4 text-pink-500" title="Video" />;
              if (c === "Monitor") return <Monitor key={c} className="w-4 h-4 text-green-500" title="Monitor" />;
              return null;
            })}
          </div>
        ),
      };
    }
    return { ...col, minWidth: 100 };
  });

  // Selection logic
  const rowIds = paged.map(u => u.id);
  const allSelected = rowIds.length > 0 && rowIds.every(id => selected.includes(id));
  const someSelected = rowIds.some(id => selected.includes(id)) && !allSelected;

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSelectAllCheckbox = () => {
    if (allSelected) {
      setSelected((prev) => prev.filter((id) => !rowIds.includes(id)));
    } else {
      setSelected((prev) => Array.from(new Set([...prev, ...rowIds])));
    }
  };

  // Column settings logic
  const handleToggleColumn = (key: ColumnKey) => {
    setVisible((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleResetColumns = () => {
    setVisible({
      name: true,
      email: true,
      status: true,
      role: true,
      userGroups: true,
      capabilities: true,
      extension: true,
    });
  };

  // Sorting logic
  const handleNameSort = () => {
    setNameSort((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  // Pagination logic
  const handleRowsPerPage = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setRowsPerPage(Number(e.target.value));
    setPage(1);
  };

  // Action bars
  const selectionBar = (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm" className="text-red-600 border-red-200 hover:bg-red-50">
        <Trash2 className="w-4 h-4 mr-1" />
        Delete
      </Button>
      <Button variant="outline" size="sm">
        <Download className="w-4 h-4 mr-1" />
        Export
      </Button>
      <span className="text-sm text-gray-600">{selected.length} selected</span>
    </div>
  );

  const defaultBar = (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm">
        <Filter className="w-4 h-4 mr-1" />
        Filter
      </Button>
      <Button variant="outline" size="sm">
        <RefreshCw className="w-4 h-4 mr-1" />
        Refresh
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setPanelOpen(true)}
      >
        <SlidersHorizontal className="w-4 h-4 mr-1" />
        Columns
      </Button>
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
      <div className="flex-1 min-h-0 min-w-0 flex flex-col">
        <div
          className="flex-1 min-h-0 min-w-0 flex flex-col overflow-x-auto"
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
        <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-10 flex items-center justify-between mt-2 flex-wrap gap-2 px-0 py-3 min-w-0">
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