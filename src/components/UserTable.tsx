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
import { userIdToExtension } from "@/data/extensionUserLinkModel";

export type UserTableProps = {
  users: any[];
  sideNavExpanded?: boolean;
  onOpenTablePanel?: (props: any) => void;
  onRowClick?: (user: any) => void;
  hideTitle?: boolean;
  hideAddButton?: boolean;
  roles?: { name: string }[];
  setUsers?: (users: any[]) => void;
};

const PAGE_SIZE_OPTIONS = [25, 50, 100];
const DEFAULT_VISIBLE = {
  name: true,
  email: true,
  status: true,
  role: true,
  userGroups: true,
  products: true,
  capabilities: true,
  extension: true,
};
const DEFAULT_ORDER = [
  "name",
  "email",
  "status",
  "role",
  "userGroups",
  "products",
  "capabilities",
  "extension",
] as const;

export function UserTable({
  users,
  sideNavExpanded = true,
  onOpenTablePanel,
  onRowClick,
  hideTitle = false,
  hideAddButton = false,
  roles = [],
  setUsers,
}: UserTableProps) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
  const [visible, setVisible] = useState<Record<string, boolean>>(DEFAULT_VISIBLE);
  const [columnOrder, setColumnOrder] = useState<string[]>([...DEFAULT_ORDER]);
  const [selected, setSelected] = useState<number[]>([]);
  const [nameSort, setNameSort] = useState<"asc" | "desc">("asc");
  const [filterBarOpen, setFilterBarOpen] = useState(false);

  // Filtering and sorting
  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );
  const sorted = [...filtered].sort((a, b) => {
    if (a.name === b.name) return 0;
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
  function handleNameSort() {
    setNameSort((prev) => (prev === "asc" ? "desc" : "asc"));
  }

  const rowPad = "py-3";
  const cellPad = "px-2";

  return (
    <div className="flex flex-col h-full min-h-0 w-full">
      {!hideTitle && (
        <div className="flex items-center justify-between mb-4 gap-4 flex-wrap max-w-full">
          <h1 className="text-3xl font-bold text-black dark:text-white">Users</h1>
          {!hideAddButton && (
            <Button className="bg-black dark:bg-[#181c20] text-white hover:bg-gray-900 dark:hover:bg-[#23272c] flex items-center gap-2 px-4 py-2 rounded" size="sm">
              <Plus className="w-5 h-5 mr-1" />
              Add user
            </Button>
          )}
        </div>
      )}
      {/* Top bar */}
      <div className="flex items-center w-full min-h-[40px] mb-2">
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
        <div className="flex-1" />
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
              className="text-blue-700 dark:text-blue-400 p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
              aria-label="Modify table"
              onClick={() => onOpenTablePanel && onOpenTablePanel({ visible, setVisible, columnOrder, setColumnOrder })}
            >
              <SlidersHorizontal className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
      {/* Table */}
      <div className="flex flex-col flex-1 min-h-0 pb-0 min-w-0">
        <div
          className="flex-1 min-h-0 rounded overflow-x-auto w-full max-w-full min-w-0 bg-white dark:bg-[#23272c]"
          style={{
            transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
          }}
        >
          <table className="w-full text-sm" style={{ minWidth: 900 }}>
            <thead>
              <tr className="border-t border-b border-gray-200 dark:border-[#23272c]">
                {columnOrder.map((colKey) => {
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
                      <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[180px] font-bold bg-white dark:bg-[#23272c]`}>Email</th>
                    );
                  }
                  if (colKey === "status") {
                    return (
                      <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[120px] font-bold bg-white dark:bg-[#23272c]`}>Status</th>
                    );
                  }
                  if (colKey === "role") {
                    return (
                      <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[120px] font-bold bg-white dark:bg-[#23272c]`}>Role</th>
                    );
                  }
                  if (colKey === "userGroups") {
                    return (
                      <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[120px] font-bold bg-white dark:bg-[#23272c]`}>User groups</th>
                    );
                  }
                  if (colKey === "products") {
                    return (
                      <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[120px] font-bold bg-white dark:bg-[#23272c]`}>Products</th>
                    );
                  }
                  if (colKey === "capabilities") {
                    return (
                      <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[120px] font-bold bg-white dark:bg-[#23272c]`}>Capabilities</th>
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
                  className="border-b border-gray-100 dark:border-[#23272c] hover:bg-gray-50 dark:hover:bg-[#23272c] cursor-pointer"
                  onClick={() => onRowClick && onRowClick(user)}
                  tabIndex={0}
                >
                  {columnOrder.map((colKey) => {
                    if (!visible[colKey]) return null;
                    if (colKey === "name") {
                      return (
                        <td key={colKey} className={`${cellPad} ${rowPad}`}>
                          <div className="flex items-center gap-2">
                            <SquareCheckbox
                              checked={selected.includes(user.id)}
                              onCheckedChange={e => {
                                e.stopPropagation();
                                toggleSelect(user.id);
                              }}
                              aria-label={`Select ${user.name}`}
                              className="w-4 h-4"
                              iconClassName="w-3 h-3"
                            />
                            <Avatar className="w-7 h-7">
                              {user.avatar ? (
                                <AvatarImage src={user.avatar} alt={user.name} />
                              ) : (
                                <AvatarFallback>
                                  {user.name
                                    .split(" ")
                                    .map((n: string) => n[0])
                                    .join("")
                                    .slice(0, 2)
                                    .toUpperCase()}
                                </AvatarFallback>
                              )}
                            </Avatar>
                            <span className="font-medium text-black dark:text-white">{user.name}</span>
                          </div>
                        </td>
                      );
                    }
                    if (colKey === "email") {
                      return <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>{user.email}</td>;
                    }
                    if (colKey === "status") {
                      return <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>{user.status}</td>;
                    }
                    if (colKey === "role") {
                      return <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>{user.role}</td>;
                    }
                    if (colKey === "userGroups") {
                      return <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>{user.userGroups?.join(", ")}</td>;
                    }
                    if (colKey === "products") {
                      return <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>{user.products?.join(", ")}</td>;
                    }
                    if (colKey === "capabilities") {
                      return <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>{user.capabilities?.join(", ")}</td>;
                    }
                    if (colKey === "extension") {
                      // Show only if user is primary for a direct extension
                      return (
                        <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>
                          {userIdToExtension[user.id] || "-"}
                        </td>
                      );
                    }
                    return null;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Pagination */}
      <div className="sticky bottom-0 left-0 right-0 bg-white dark:bg-[#23272c] border-t border-gray-200 dark:border-[#23272c] z-10 flex items-center justify-between mt-2 flex-wrap gap-2 px-0 py-3">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 dark:text-gray-300">Rows per page</span>
          <select
            className="border border-gray-300 dark:border-[#23272c] rounded px-2 py-1 text-sm bg-white dark:bg-[#23272c] text-gray-900 dark:text-white"
            value={rowsPerPage}
            onChange={handleRowsPerPage}
          >
            {PAGE_SIZE_OPTIONS.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-300">
          {total === 0
            ? "0"
            : `${(page - 1) * rowsPerPage + 1}-${Math.min(page * rowsPerPage, total)} of ${total}`}
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full text-black dark:text-white"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Button>
          <span className="text-sm text-black dark:text-white">{`Page ${page}/${pageCount || 1}`}</span>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full text-black dark:text-white"
            disabled={page === pageCount || pageCount === 0}
            onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default UserTable;