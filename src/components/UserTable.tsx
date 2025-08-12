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
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { userIdToExtension } from "@/data/extensionUserLinkModel";
import { useNavigate } from "react-router-dom";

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
};

type Group = {
  id: number;
  name: string;
  color: string;
};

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

const PAGE_SIZE_OPTIONS = [25, 50, 100];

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

export function UserTable(props: UserTableProps) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
  const [selected, setSelected] = useState<number[]>([]);
  const [visible, setVisible] = useState<Record<ColumnKey, boolean>>(DEFAULT_VISIBLE);
  const [columnOrder, setColumnOrder] = useState<ColumnKey[]>([...DEFAULT_ORDER]);
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [nameSort, setNameSort] = useState<"asc" | "desc">("asc");

  const navigate = useNavigate();

  // Filtering and sorting
  const filtered = props.users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase()) ||
      (u.userGroups || []).join(",").toLowerCase().includes(search.toLowerCase())
  );
  const sorted = [...filtered].sort((a, b) => {
    if (nameSort === "asc") return a.name.localeCompare(b.name);
    return b.name.localeCompare(a.name);
  });
  const total = sorted.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const paged = sorted.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  // Selection logic
  const allSelected = paged.length > 0 && paged.every((u) => selected.includes(u.id));
  const someSelected = paged.some((u) => selected.includes(u.id)) && !allSelected;

  function handleSelectAllCheckbox() {
    if (allSelected || someSelected) {
      setSelected([]);
    } else {
      setSelected([
        ...selected,
        ...paged.filter((u) => !selected.includes(u.id)).map((u) => u.id),
      ]);
    }
  }
  function toggleSelect(id: number) {
    setSelected(selected.includes(id) ? selected.filter((i) => i !== id) : [...selected, id]);
  }

  function handleNameSort() {
    setNameSort((prev) => (prev === "asc" ? "desc" : "asc"));
  }

  // Table row/column padding
  const rowPad = density === "compact" ? "py-2" : "py-3";
  const cellPad = density === "compact" ? "px-2" : "px-2";

  // --- Selection bar (when rows are selected) ---
  const selectionBar = (
    <div className="flex items-center w-full min-h-[40px]">
      {/* ... unchanged ... */}
    </div>
  );

  // --- Default bar (when no selection) ---
  const defaultBar = (
    <div className="flex items-center w-full min-h-[40px]">
      {/* ... unchanged ... */}
    </div>
  );

  return (
    <div className="flex flex-row h-full w-full items-stretch relative min-w-0">
      <div className="relative flex-1 min-w-0 h-full">
        <div className="flex flex-col min-h-0 min-w-0 h-full transition-all duration-300 ease-in-out">
          <div className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-transparent z-10" style={{ maxWidth: "100vw" }}>
            <div className="flex items-center justify-between mb-4 gap-4 flex-wrap max-w-full">
              {!props.hideTitle && (
                <h1 className="text-3xl font-bold text-black dark:text-white">Users</h1>
              )}
              {!props.hideAddButton && (
                <Button
                  className="bg-black dark:bg-[#181c20] text-white hover:bg-gray-900 dark:hover:bg-[#23272c] flex items-center gap-2 px-4 py-2 rounded"
                  size="sm"
                  onClick={props.onAddUser}
                >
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
              <table className="w-full text-sm" style={{ minWidth: 900 }}>
                <thead>
                  {/* ... unchanged ... */}
                </thead>
                <tbody>
                  {paged.length === 0 && (
                    <tr>
                      <td colSpan={columnOrder.length} className="text-center py-8 text-gray-400 dark:text-gray-500">
                        No users found.
                      </td>
                    </tr>
                  )}
                  {paged.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b border-gray-100 dark:border-[#23272c] hover:bg-gray-50 dark:hover:bg-[#23272c] cursor-pointer transition"
                      onClick={() => navigate(`/admin/people/users/${user.id}`)}
                      tabIndex={0}
                      style={{ userSelect: "none" }}
                    >
                      {columnOrder.map((colKey) => {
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
                                <Avatar className="w-8 h-8">
                                  {user.avatar ? (
                                    <AvatarImage src={user.avatar} alt={user.name} />
                                  ) : (
                                    <AvatarFallback>
                                      {getInitials(user.name)}
                                    </AvatarFallback>
                                  )}
                                </Avatar>
                                <span className="font-medium text-black dark:text-white">{user.name}</span>
                              </div>
                            </td>
                          );
                        }
                        // ... unchanged ...
                        return null;
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Pagination */}
            {/* ... unchanged ... */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserTable;