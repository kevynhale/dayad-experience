import React, { useState } from "react";
import { AvatarWithPresence } from "./AvatarWithPresence";
import { productDetails, Product } from "@/components/ProductLabel";
import { Badge } from "@/components/ui/badge";
import { Download, Trash2, User, UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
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
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);

  // Filtering and sorting
  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );
  const total = filtered.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const paged = filtered.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  // Row actions
  function handleDelete(user: User) {
    setUsers((prev) => prev.filter((u) => u.id !== user.id));
    showSuccess(`Deleted user: ${user.name}`);
  }
  function handleChangeStatus(user: User) {
    const newStatus = prompt("Enter new status (Active, Inactive, Invite sent, No products):", user.status);
    if (!newStatus) return;
    setUsers((prev) =>
      prev.map((u) => (u.id === user.id ? { ...u, status: newStatus } : u))
    );
    showSuccess(`Status updated for ${user.name}.`);
  }
  function handleChangeRole(user: User) {
    const newRole = prompt("Enter new role:", user.role);
    if (!newRole) return;
    setUsers((prev) =>
      prev.map((u) => (u.id === user.id ? { ...u, role: newRole } : u))
    );
    showSuccess(`Role updated for ${user.name}.`);
  }

  // Export selected users as CSV
  function handleExport() {
    const csv = [
      Object.keys(users[0]).join(","),
      ...users.map(u => Object.values(u).map(v => `"${String(v ?? "")}"`).join(",")),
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
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        {!props.hideTitle && <h1 className="text-2xl font-bold">Users</h1>}
        <div className="flex items-center gap-2">
          {!props.hideAddButton && (
            <Button onClick={props.onAddUser}>Add user</Button>
          )}
          <Button variant="outline" onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>
      <div className="mb-4">
        <input
          className="w-80 border border-gray-300 rounded px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
          placeholder="Search users"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      <div className="flex-1 overflow-y-auto border border-gray-200 rounded-lg">
        <table className="w-full text-sm" style={{ minWidth: 900 }}>
          <thead className="sticky top-0 bg-white">
            <tr>
              <th className="text-left font-bold py-3 px-4">Name</th>
              <th className="text-left font-bold py-3 px-4">Email</th>
              <th className="text-left font-bold py-3 px-4">Status</th>
              <th className="text-left font-bold py-3 px-4">Role</th>
              <th className="text-left font-bold py-3 px-4">User groups</th>
              <th className="text-left font-bold py-3 px-4">Capabilities</th>
              <th className="text-left font-bold py-3 px-4">Extension</th>
              <th className="text-right font-bold py-3 px-4"></th>
            </tr>
          </thead>
          <tbody>
            {paged.length === 0 && (
              <tr>
                <td colSpan={8} className="text-center py-8 text-gray-400">
                  No users found.
                </td>
              </tr>
            )}
            {paged.map((user) => (
              <tr
                key={user.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition cursor-pointer"
                onClick={() => props.onRowClick && props.onRowClick(user)}
                tabIndex={0}
                style={{ userSelect: "none" }}
              >
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <AvatarWithPresence
                      src={user.avatar}
                      fallback={getInitials(user.name)}
                      presence={user.presence}
                      className="w-8 h-8"
                    />
                    <span className="font-medium text-black">{user.name}</span>
                  </div>
                </td>
                <td className="py-3 px-4">{user.email}</td>
                <td className="py-3 px-4"><StatusBadge status={user.status} /></td>
                <td className="py-3 px-4">{user.role}</td>
                <td className="py-3 px-4">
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
                </td>
                <td className="py-3 px-4">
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
                </td>
                <td className="py-3 px-4">{user.extension}</td>
                <td className="py-3 px-4 text-right">
                  <div className="flex items-center gap-2 justify-end">
                    <Button variant="ghost" size="icon" onClick={e => { e.stopPropagation(); handleDelete(user); }}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={e => { e.stopPropagation(); handleChangeStatus(user); }}>
                      <User className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={e => { e.stopPropagation(); handleChangeRole(user); }}>
                      <UserCog className="w-4 h-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between mt-4 text-sm">
        <div>
          Rows per page:
          <select
            value={rowsPerPage}
            onChange={e => { setRowsPerPage(Number(e.target.value)); setPage(1); }}
            className="ml-2 border rounded-md px-2 py-1"
          >
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>
        <div>{`${(page - 1) * rowsPerPage + 1}-${Math.min(page * rowsPerPage, total)} of ${total}`}</div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>&lt;</Button>
          <span>Page {page} of {pageCount}</span>
          <Button variant="ghost" size="sm" onClick={() => setPage(p => Math.min(pageCount, p + 1))} disabled={page === pageCount}>&gt;</Button>
        </div>
      </div>
    </div>
  );
}

export default UserTable;