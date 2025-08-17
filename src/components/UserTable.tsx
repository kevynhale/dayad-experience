import React, { useState } from "react";
import { AvatarWithPresence } from "./AvatarWithPresence";
import { productDetails, Product } from "@/components/ProductLabel";
import { Badge } from "@/components/ui/badge";
import { Download, Trash2, User, UserCog, SlidersHorizontal, ArrowUp, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { RightPanel } from "@/components/RightPanel";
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

  // --- Selection mode layout ---
  const selectionBar = (
    <div className="flex items-center w-full min-h-[40px] mb-2">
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
        <Button
          className="text-base font-normal text-black hover:underline"
          variant="ghost"
          onClick={() => setSelected([])}
          tabIndex={0}
          type="button"
        >
          Clear
        </Button>
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-2 flex-shrink-0">
        <Button
          variant="ghost"
          size="icon"
          className="p-0.5 w-8 h-8"
          aria-label="Modify table"
          onClick={() => setPanelOpen(true)}
        >
          <SlidersHorizontal className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );

  // --- Default bar (when no selection) ---
  const defaultBar = (
    <div className="flex items-center w-full min-h-[40px] mb-2">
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
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-2 flex-shrink-0">
        <Button
          variant="ghost"
          size="icon"
          className="p-0.5 w-8 h-8"
          aria-label="Modify table"
          onClick={() => setPanelOpen(true)}
        >
          <SlidersHorizontal className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );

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
      {/* Top bar: selection or default */}
      {selected.length > 0 ? selectionBar : defaultBar}
      {/* Table */}
      <div className="w-full overflow-hidden bg-white max-w-full min-h-0 flex-1 flex flex-col" style={{ minWidth: 400, overflowY: "auto" }}>
        <table className="w-full text-sm" style={{ minWidth: 900 }}>
          <thead>
            <tr className="border-b border-gray-200">
              {orderedColumns.map((colKey) => {
                if (!visible[colKey]) return null;
                if (colKey === "name") {
                  return (
                    <th key={colKey} className="py-3 px-4 text-left min-w-[180px] font-bold bg-white">
                      <div className="flex items-center gap-2">
                        <SquareCheckbox
                          checked={allSelected}
                          indeterminate={someSelected}
                          onCheckedChange={handleSelectAllCheckbox}
                          aria-label="Select all"
                          className="w-4 h-4"
                          iconClassName="w-3 h-3"
                        />
                        <span className="font-bold">Name</span>
                      </div>
                    </th>
                  );
                }
                if (colKey === "email") {
                  return <th key={colKey} className="py-3 px-4 text-left min-w-[180px] font-bold bg-white">Email</th>;
                }
                if (colKey === "status") {
                  return <th key={colKey} className="py-3 px-4 text-left min-w-[120px] font-bold bg-white">Status</th>;
                }
                if (colKey === "role") {
                  return <th key={colKey} className="py-3 px-4 text-left min-w-[120px] font-bold bg-white">Role</th>;
                }
                if (colKey === "userGroups") {
                  return (
                    <th key={colKey} className="py-3 px-4 text-left min-w-[120px] font-bold bg-white">User groups</th>
                  );
                }
                if (colKey === "capabilities") {
                  return (
                    <th key={colKey} className="py-3 px-4 text-left min-w-[120px] font-bold bg-white">Capabilities</th>
                  );
                }
                if (colKey === "extension") {
                  return (
                    <th key={colKey} className="py-3 px-4 text-left min-w-[120px] font-bold bg-white">Extension</th>
                  );
                }
                return null;
              })}
            </tr>
          </thead>
          <tbody>
            {paged.length === 0 && (
              <tr>
                <td colSpan={orderedColumns.length} className="text-center py-8 text-gray-400">
                  No users found.
                </td>
              </tr>
            )}
            {paged.map((user) => (
              <tr
                key={user.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition cursor-pointer"
                tabIndex={0}
                style={{ userSelect: "none" }}
                onClick={() => props.onRowClick && props.onRowClick(user)}
              >
                {orderedColumns.map((colKey) => {
                  if (!visible[colKey]) return null;
                  if (colKey === "name") {
                    return (
                      <td key={colKey} className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <SquareCheckbox
                            checked={selected.includes(user.id)}
                            onCheckedChange={() => toggleSelect(user.id)}
                            aria-label={`Select ${user.name}`}
                            className="w-4 h-4"
                            iconClassName="w-3 h-3"
                            onClick={e => e.stopPropagation()}
                          />
                          <AvatarWithPresence
                            src={user.avatar}
                            fallback={getInitials(user.name)}
                            presence={user.presence}
                            className="w-8 h-8"
                          />
                          <span className="font-medium text-black">{user.name}</span>
                        </div>
                      </td>
                    );
                  }
                  if (colKey === "email") {
                    return <td key={colKey} className="py-3 px-4 text-black">{user.email}</td>;
                  }
                  if (colKey === "status") {
                    return <td key={colKey} className="py-3 px-4"><StatusBadge status={user.status} /></td>;
                  }
                  if (colKey === "role") {
                    return <td key={colKey} className="py-3 px-4 text-black">{user.role}</td>;
                  }
                  if (colKey === "userGroups") {
                    return (
                      <td key={colKey} className="py-3 px-4">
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
                      <td key={colKey} className="py-3 px-4">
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
                    );
                  }
                  if (colKey === "extension") {
                    return <td key={colKey} className="py-3 px-4 text-black">{user.extension}</td>;
                  }
                  return null;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-20 flex items-center justify-between mt-2 flex-wrap gap-2 px-0 py-3" style={{ minHeight: 56 }}>
        <div className="flex items-center gap-2 pl-2">
          <span className="text-sm text-gray-600">Rows per page</span>
          <select
            className="border border-gray-300 rounded px-2 py-1 text-sm bg-white text-gray-900"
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
        <div className="text-sm text-gray-600">
          {total === 0
            ? "0"
            : `${(page - 1) * rowsPerPage + 1}-${Math.min(page * rowsPerPage, total)} of ${total}`}
        </div>
        <div className="flex items-center gap-1 pr-2">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full text-black"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Button>
          <span className="text-sm text-black">{`Page ${pageCount === 0 ? 0 : page}/${pageCount || 1}`}</span>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full text-black"
            disabled={page === pageCount || pageCount === 0}
            onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Button>
        </div>
      </div>
      {/* RightPanel for column settings */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          height: "100%",
          width: PANEL_WIDTH,
          pointerEvents: panelOpen ? "auto" : "none",
          zIndex: 30,
          transition: "transform 0.3s cubic-bezier(.4,1,.4,1)",
          transform: panelOpen ? "translateX(0)" : `translateX(${PANEL_WIDTH}px)`,
          display: "flex",
        }}
      >
        <RightPanel
          type={panelOpen ? "table" : null}
          open={panelOpen}
          onClose={() => setPanelOpen(false)}
          tablePanelProps={tablePanelProps}
        />
      </div>
    </div>
  );
}

export default UserTable;