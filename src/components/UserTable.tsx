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
import { productDetails, Product } from "@/components/ProductLabel";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";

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

// Status badge component matching screenshot
function StatusBadge({ status }: { status: string }) {
  let style: React.CSSProperties = {};
  const showIcon = status === 'Invite sent';

  switch (status) {
    case "Active":
      style = {
        backgroundColor: 'var(--goto-surface-color-success-secondary)',
        color: 'var(--goto-type-color-success)',
      };
      break;
    case "Inactive":
      style = {
        backgroundColor: 'var(--goto-surface-color-secondary)',
        color: 'var(--goto-type-color-secondary)',
      };
      break;
    case "Invite sent":
      style = {
        backgroundColor: 'var(--goto-surface-color-warning-secondary)',
        color: 'var(--goto-type-color-warning)',
      };
      break;
    case "No products":
      style = {
        backgroundColor: 'var(--goto-surface-color-danger-secondary)',
        color: 'var(--goto-type-color-danger)',
      };
      break;
    default:
      style = {
        backgroundColor: 'var(--goto-surface-color-secondary)',
        color: 'var(--goto-type-color-secondary)',
      };
  }

  return (
    <div className="flex items-center gap-2">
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
      {showIcon && <RefreshCw className="w-4 h-4" style={{ color: 'var(--goto-icon-color-brand-default)' }} />}
    </div>
  );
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
          onClick={() => setSelected(filtered.map(u => u.id))}
          tabIndex={0}
          type="button"
        >
          Select all {total}
        </button>
        <button
          className="ml-2 text-base font-normal text-black hover:underline"
          onClick={() => setSelected([])}
          tabIndex={0}
          type="button"
        >
          Clear
        </button>
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-2 flex-shrink-0">
        <Button variant="ghost" size="icon" className="text-blue-700 p-0.5 w-8 h-8 hover:bg-blue-50" tabIndex={0}>
          <UsersIcon className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-blue-700 p-0.5 w-8 h-8 hover:bg-blue-50" tabIndex={0}>
          <Download className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-blue-700 p-0.5 w-8 h-8 hover:bg-blue-50" tabIndex={0}>
          <Trash2 className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-blue-700 p-0.5 w-8 h-8 hover:bg-blue-50" tabIndex={0}>
          <MoreVertical className="w-5 h-5" />
        </Button>
        <div className="h-6 w-px bg-gray-200 mx-2" />
        <Button
          variant="ghost"
          size="icon"
          className="p-0.5 w-8 h-8 text-blue-700 hover:bg-transparent focus:bg-transparent"
          aria-label="Filter"
        >
          <Filter className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );

  // --- Default bar (when no selection) ---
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
            style={{ fontSize: 16 }}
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
      <div className="flex items-center gap-0">
        <div className="h-6 w-px bg-gray-200 mr-2" />
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="text-blue-700 p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
            aria-label="Export"
          >
            <Download className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-blue-700 p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
            aria-label="Modify table"
            onClick={() =>
              props.onOpenTablePanel &&
              props.onOpenTablePanel({
                visible,
                onToggle: (key: ColumnKey) => {
                  if (key === "name") return;
                  setVisible((v) => ({ ...v, [key]: !v[key] }));
                },
                onReset: () => {
                  setVisible(DEFAULT_VISIBLE);
                  setColumnOrder([...DEFAULT_ORDER]);
                },
                density,
                onDensityChange: setDensity,
                columnOrder,
                onColumnOrderChange: setColumnOrder,
              })
            }
          >
            <SlidersHorizontal className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );

  const headerStyle: React.CSSProperties = {
    color: 'rgba(70, 91, 107, 1)',
    fontSize: '0.875rem',
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen-Sans, Ubuntu, Cantarell, 'Helvetica Neue', sans-serif",
    fontWeight: 500,
    lineHeight: 'unset',
    textTransform: 'unset',
    WebkitAppRegion: 'no-drag',
  };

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
                  <tr className="border-t border-b border-gray-200 dark:border-[#23272c]">
                    {columnOrder.map((colKey) => {
                      if (!visible[colKey]) return null;
                      if (colKey === "name") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[180px] bg-white dark:bg-[#23272c]`} style={headerStyle}>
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
                              <span>Name</span>
                            </div>
                          </th>
                        );
                      }
                      if (colKey === "email") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[180px] bg-white dark:bg-[#23272c]`} style={headerStyle}>Email</th>
                        );
                      }
                      if (colKey === "status") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[120px] bg-white dark:bg-[#23272c]`} style={headerStyle}>Status</th>
                        );
                      }
                      if (colKey === "role") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[120px] bg-white dark:bg-[#23272c]`} style={headerStyle}>Role</th>
                        );
                      }
                      if (colKey === "userGroups") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[120px] bg-white dark:bg-[#23272c]`} style={headerStyle}>User groups</th>
                        );
                      }
                      if (colKey === "capabilities") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[200px] bg-white dark:bg-[#23272c]`} style={headerStyle}>Capabilities</th>
                        );
                      }
                      if (colKey === "extension") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[120px] bg-white dark:bg-[#23272c]`} style={headerStyle}>Extension</th>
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
                  {paged.map((user) => {
                    const status = (user.capabilities || []).length === 0 ? "No products" : user.status;
                    return (
                      <tr
                        key={user.id}
                        className="border-b border-gray-100 dark:border-[#23272c] hover:bg-gray-50 dark:hover:bg-[#23272c] cursor-pointer transition"
                        onClick={() => props.onRowClick && props.onRowClick(user)}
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
                          if (colKey === "email") {
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>
                                {user.email}
                              </td>
                            );
                          }
                          if (colKey === "status") {
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>
                                <StatusBadge status={status} />
                              </td>
                            );
                          }
                          if (colKey === "role") {
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>
                                {user.role}
                              </td>
                            );
                          }
                          if (colKey === "userGroups") {
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad}`}>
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
                            );
                          }
                          if (colKey === "capabilities") {
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>
                                <div className="flex items-center gap-2">
                                  {(user.capabilities || []).map(capability => {
                                    const details = productDetails[capability as Product];
                                    if (!details) return null;
                                    const Icon = details.icon;
                                    return (
                                      <TooltipProvider key={capability}>
                                        <Tooltip>
                                          <TooltipTrigger>
                                            <span
                                              className="inline-flex items-center justify-center rounded w-6 h-6"
                                              style={{ backgroundColor: details.color }}
                                            >
                                              <Icon className="w-4 h-4 text-white" />
                                            </span>
                                          </TooltipTrigger>
                                          <TooltipContent>
                                            <p>{details.title}</p>
                                          </TooltipContent>
                                        </Tooltip>
                                      </TooltipProvider>
                                    );
                                  })}
                                </div>
                              </td>
                            );
                          }
                          if (colKey === "extension") {
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>
                                {user.extension}
                              </td>
                            );
                          }
                          return null;
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {/* Pagination */}
            <div className="sticky bottom-0 left-0 right-0 bg-white dark:bg-[#23272c] border-t border-gray-200 dark:border-[#23272c] z-20 flex items-center justify-between mt-2 flex-wrap gap-2 px-0 py-3" style={{ minHeight: 56 }}>
              <div className="flex items-center gap-2 pl-2">
                <span className="text-sm text-gray-600 dark:text-gray-300">Rows per page</span>
                <select
                  className="border border-gray-300 dark:border-[#23272c] rounded px-2 py-1 text-sm bg-white dark:bg-[#23272c] text-gray-900 dark:text-white"
                  value={rowsPerPage}
                  onChange={e => {
                    setRowsPerPage(Number(e.target.value));
                    setPage(1);
                  }}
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
              <div className="flex items-center gap-1 pr-2">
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
        </div>
      </div>
    </div>
  );
}

export default UserTable;