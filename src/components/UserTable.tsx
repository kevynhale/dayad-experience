import React, { useState } from "react";
import { AvatarWithPresence } from "./AvatarWithPresence";
import { productDetails, Product } from "@/components/ProductLabel";
import { Badge } from "@/components/ui/badge";
import { Download, Trash2, User, UserCog, SlidersHorizontal, ArrowUp, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { RightPanel } from "@/components/RightPanel";
import { showSuccess } from "@/utils/toast";
import { SharedTable } from "@/components/workspace/SharedTable";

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
  presence?: string;
};

type Group = {
  id: number;
  name: string;
  color: string;
};

type UserTableProps = {
  users: User[];
  sideNavExpanded?: boolean;
  onOpenTablePanel?: (props: any) => void;
  roles?: { name: string }[];
  setUsers?: (users: User[]) => void;
  onRowClick?: (user: User) => void;
  hideTitle?: boolean;
  hideAddButton?: boolean;
  groups?: Group[];
  onAddUser?: () => void;
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function StatusBadge({ status }: { status: string }) {
  let style: React.CSSProperties = {};
  const textColor = 'var(--goto-type-color-default)';
  switch (status) {
    case "Active":
      style = { backgroundColor: 'var(--goto-surface-color-success-secondary)', color: textColor };
      break;
    case "Inactive":
      style = { backgroundColor: 'var(--goto-surface-color-secondary)', color: textColor };
      break;
    case "Invite sent":
      style = { backgroundColor: 'var(--goto-surface-color-warning-secondary)', color: textColor };
      break;
    case "No products":
      style = { backgroundColor: 'var(--goto-surface-color-danger-secondary)', color: textColor };
      break;
    default:
      style = { backgroundColor: 'var(--goto-surface-color-secondary)', color: textColor };
  }
  return (
    <span
      className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
      style={{
        ...style,
        minWidth: 0,
        fontWeight: 500,
        letterSpacing: 0,
        lineHeight: "18px",
        whiteSpace: "nowrap",
      }}
    >
      {status}
    </span>
  );
}

const PAGE_SIZE_OPTIONS = [25, 50, 100];
const DEFAULT_VISIBLE = {
  name: true,
  email: true,
  status: true,
  role: true,
  userGroups: true,
  capabilities: true,
  extension: true,
};
const DEFAULT_ORDER = ["name", "email", "status", "role", "userGroups", "capabilities", "extension"] as const;
type ColumnKey = typeof DEFAULT_ORDER[number];

const PANEL_WIDTH = 340;

export function UserTable(props: UserTableProps) {
  const [users, setUsers] = useState<User[]>(props.users);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
  const [selected, setSelected] = useState<number[]>([]);
  const [visible, setVisible] = useState<Record<ColumnKey, boolean>>(DEFAULT_VISIBLE);
  const [columnOrder, setColumnOrder] = useState<ColumnKey[]>([...DEFAULT_ORDER]);
  const [panelOpen, setPanelOpen] = useState(false);
  const [sortAsc, setSortAsc] = useState(true);

  // Filtering and sorting
  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );
  const sorted = [...filtered].sort((a, b) => {
    if (sortAsc) return a.name.localeCompare(b.name);
    return b.name.localeCompare(a.name);
  });
  const total = sorted.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const paged = sorted.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  // Selection logic
  const allSelected = paged.length > 0 && paged.every((u) => selected.includes(u.id));
  const someSelected = paged.some((u) => selected.includes(u.id)) && !allSelected;

  function toggleSelect(id: number) {
    setSelected(selected.includes(id) ? selected.filter((i) => i !== id) : [...selected, id]);
  }

  function handleSelectAllCheckbox() {
    if (allSelected || someSelected) {
      setSelected([]);
    } else {
      setSelected([...selected, ...paged.filter((u) => !selected.includes(u.id)).map((u) => u.id)]);
    }
  }

  // Row actions
  function handleDelete(usersToDelete: User[]) {
    setUsers((prev) => prev.filter((u) => !usersToDelete.some(sel => sel.id === u.id)));
    showSuccess(`Deleted ${usersToDelete.length} user${usersToDelete.length > 1 ? "s" : ""}.`);
    setSelected([]);
  }
  function handleChangeStatus(usersToChange: User[]) {
    const newStatus = prompt("Enter new status (Active, Inactive, Invite sent, No products):", usersToChange[0]?.status || "Active");
    if (!newStatus) return;
    setUsers((prev) =>
      prev.map((u) =>
        usersToChange.some(sel => sel.id === u.id) ? { ...u, status: newStatus } : u
      )
    );
    showSuccess(`Status updated for ${usersToChange.length} user${usersToChange.length > 1 ? "s" : ""}.`);
    setSelected([]);
  }
  function handleChangeRole(usersToChange: User[]) {
    const newRole = prompt("Enter new role:", usersToChange[0]?.role || "Member");
    if (!newRole) return;
    setUsers((prev) =>
      prev.map((u) =>
        usersToChange.some(sel => sel.id === u.id) ? { ...u, role: newRole } : u
      )
    );
    showSuccess(`Role updated for ${usersToChange.length} user${usersToChange.length > 1 ? "s" : ""}.`);
    setSelected([]);
  }
  function handleExport(usersToExport: User[]) {
    if (usersToExport.length === 0) return;
    const csv = [
      Object.keys(usersToExport[0]).join(","),
      ...usersToExport.map(u => Object.values(u).map(v => `"${String(v ?? "")}"`).join(",")),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "users.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showSuccess("Exported users as CSV.");
    setSelected([]);
  }

  // Table panel props for ColumnSettingsPanel
  const tablePanelProps = {
    visible,
    onToggle: (key: ColumnKey) => {
      if (key === "name") return; // name is locked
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
    onClose: () => setPanelOpen(false),
  };

  // Table columns
  const orderedColumns = columnOrder;

  // Build unique values for role and status for filterableColumns
  const uniqueRoles = Array.from(new Set(users.map(u => u.role))).filter(Boolean);
  const uniqueStatuses = Array.from(new Set(users.map(u => u.status))).filter(Boolean);

  // SharedTable columns definition
  const sharedTableColumns = [
    {
      accessorKey: "name",
      header: "Name",
      cell: (row: User) => (
        <div className="flex items-center gap-2">
          <AvatarWithPresence
            src={row.avatar}
            fallback={getInitials(row.name)}
            presence={row.presence}
            className="w-8 h-8"
          />
          <span className="font-medium text-black">{row.name}</span>
        </div>
      ),
      enableSorting: true,
      type: "string",
    },
    {
      accessorKey: "email",
      header: "Email",
      enableSorting: true,
      type: "string",
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: (row: User) => <StatusBadge status={row.status} />,
      enableSorting: true,
      type: "enum",
      options: uniqueStatuses,
    },
    {
      accessorKey: "role",
      header: "Role",
      enableSorting: true,
      type: "enum",
      options: uniqueRoles,
    },
    {
      accessorKey: "userGroups",
      header: "User groups",
      cell: (row: User) => (
        <div className="flex items-center gap-1 flex-wrap">
          {(row.userGroups || []).map((groupName) => (
            <span
              key={groupName}
              className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
              style={{
                backgroundColor: 'var(--goto-surface-color-secondary)',
                color: 'var(--goto-type-color-secondary)',
                fontWeight: 500,
              }}
            >
              {groupName}
            </span>
          ))}
        </div>
      ),
      enableSorting: false,
      type: "string",
    },
    {
      accessorKey: "capabilities",
      header: "Capabilities",
      cell: (row: User) => (
        <div className="flex items-center gap-2">
          {(row.capabilities || []).map(capability => {
            const details = productDetails[capability as Product];
            if (!details) return null;
            const Icon = details.icon;
            return (
              <span key={capability} className="inline-flex items-center justify-center rounded w-6 h-6" style={{ backgroundColor: details.color }}>
                <Icon className="w-4 h-4 text-white" />
              </span>
            );
          })}
        </div>
      ),
      enableSorting: false,
      type: "string",
    },
    {
      accessorKey: "extension",
      header: "Extension",
      enableSorting: true,
      type: "string",
    },
  ];

  // Bulk actions for selection mode
  const selectActions = [
    {
      label: "Change Role",
      icon: <UserCog className="w-4 h-4" />,
      onClick: (rows: User[]) => handleChangeRole(rows),
    },
    {
      label: "Change Status",
      icon: <User className="w-4 h-4" />,
      onClick: (rows: User[]) => handleChangeStatus(rows),
    },
    {
      label: "Delete",
      icon: <Trash2 className="w-4 h-4" />,
      onClick: (rows: User[]) => handleDelete(rows),
    },
    {
      label: "Export",
      icon: <Download className="w-4 h-4" />,
      onClick: (rows: User[]) => handleExport(rows),
    },
  ];

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white relative px-6 pt-8 pb-6">
      <div className="flex items-center justify-between mb-4 gap-4 flex-wrap max-w-full">
        {!props.hideTitle && <h1 className="text-3xl font-bold text-black">Users</h1>}
        <div className="flex items-center gap-2">
          {!props.hideAddButton && (
            <Button onClick={props.onAddUser}>Add user</Button>
          )}
        </div>
      </div>
      <SharedTable
        data={users}
        columns={sharedTableColumns}
        onRowClick={props.onRowClick}
        filterableColumns={[
          { key: "role", label: "Role" },
          { key: "status", label: "Status" },
        ]}
        selectActions={selectActions}
      />
    </div>
  );
}

export default UserTable;