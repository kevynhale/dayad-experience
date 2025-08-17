import React, { useState } from "react";
import { SharedTable, ColumnDef } from "@/components/workspace/SharedTable";
import { AvatarWithPresence } from "./AvatarWithPresence";
import { productDetails, Product } from "@/components/ProductLabel";
import { Badge } from "@/components/ui/badge";
import { Download, Trash2, User, UserCog } from "lucide-react";
import { showSuccess } from "@/utils/toast";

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

export function UserTable(props: UserTableProps) {
  const [users, setUsers] = useState<User[]>(props.users);

  // --- Table columns ---
  const columns: ColumnDef<User>[] = [
    {
      accessorKey: "name",
      header: "Name",
      cell: (user) => (
        <div className="flex items-center gap-2">
          <AvatarWithPresence
            src={user.avatar}
            fallback={getInitials(user.name)}
            presence={user.presence}
            className="w-8 h-8"
          />
          <span className="font-medium text-black">{user.name}</span>
        </div>
      ),
    },
    {
      accessorKey: "email",
      header: "Email",
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: (user) => <StatusBadge status={user.status} />,
    },
    {
      accessorKey: "role",
      header: "Role",
    },
    {
      accessorKey: "userGroups",
      header: "User groups",
      cell: (user) => (
        <div className="flex items-center gap-1 flex-wrap">
          {(user.userGroups || []).map((groupName) => (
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
    },
    {
      accessorKey: "capabilities",
      header: "Capabilities",
      cell: (user) => (
        <div className="flex items-center gap-2">
          {(user.capabilities || []).map(capability => {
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
    },
    {
      accessorKey: "extension",
      header: "Extension",
    },
  ];

  // --- Select Actions ---
  const selectActions = [
    {
      label: "Export",
      icon: <Download className="w-4 h-4" />,
      onClick: (rows: User[]) => {
        // Export selected users as CSV
        const csv = [
          Object.keys(users[0]).join(","),
          ...rows.map(u => Object.values(u).map(v => `"${String(v ?? "")}"`).join(",")),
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
        showSuccess("Exported selected users as CSV.");
      },
    },
    {
      label: "Delete",
      icon: <Trash2 className="w-4 h-4" />,
      onClick: (rows: User[]) => {
        setUsers(prev => prev.filter(u => !rows.some(r => r.id === u.id)));
        showSuccess("Deleted selected users.");
      },
    },
    {
      label: "Change Status",
      icon: <User className="w-4 h-4" />,
      onClick: (rows: User[]) => {
        const newStatus = prompt("Enter new status (Active, Inactive, Invite sent, No products):", "Active");
        if (!newStatus) return;
        setUsers(prev =>
          prev.map(u =>
            rows.some(r => r.id === u.id) ? { ...u, status: newStatus } : u
          )
        );
        showSuccess("Status updated for selected users.");
      },
    },
    {
      label: "Change Role",
      icon: <UserCog className="w-4 h-4" />,
      onClick: (rows: User[]) => {
        const newRole = prompt("Enter new role:", "Member");
        if (!newRole) return;
        setUsers(prev =>
          prev.map(u =>
            rows.some(r => r.id === u.id) ? { ...u, role: newRole } : u
          )
        );
        showSuccess("Role updated for selected users.");
      },
    },
  ];

  // --- Row Actions ---
  const rowActions = [
    {
      label: "Delete",
      icon: <Trash2 className="w-4 h-4" />,
      onClick: (user: User) => {
        setUsers(prev => prev.filter(u => u.id !== user.id));
        showSuccess(`Deleted user: ${user.name}`);
      },
    },
    {
      label: "Change Status",
      icon: <User className="w-4 h-4" />,
      onClick: (user: User) => {
        const newStatus = prompt("Enter new status (Active, Inactive, Invite sent, No products):", user.status);
        if (!newStatus) return;
        setUsers(prev =>
          prev.map(u =>
            u.id === user.id ? { ...u, status: newStatus } : u
          )
        );
        showSuccess(`Status updated for ${user.name}.`);
      },
    },
    {
      label: "Change Role",
      icon: <UserCog className="w-4 h-4" />,
      onClick: (user: User) => {
        const newRole = prompt("Enter new role:", user.role);
        if (!newRole) return;
        setUsers(prev =>
          prev.map(u =>
            u.id === user.id ? { ...u, role: newRole } : u
          )
        );
        showSuccess(`Role updated for ${user.name}.`);
      },
    },
  ];

  return (
    <SharedTable
      data={users}
      columns={columns}
      onRowClick={props.onRowClick}
      selectActions={selectActions}
      rowActions={rowActions}
    />
  );
}

export default UserTable;