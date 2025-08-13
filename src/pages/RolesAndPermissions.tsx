import React, { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
  DialogOverlay,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useNavigate, useLocation, Routes, Route } from "react-router-dom";
import { Plus, SlidersHorizontal, Info } from "lucide-react";
import { RightPanel } from "@/components/RightPanel";
import { INITIAL_ROLES_WITH_COUNTS } from "@/data/initialModel";

// --- Role Detail Page ---
function RoleDetail({ roleName }: { roleName: string }) {
  // For demo, just show the role name and a back button
  return (
    <div className="flex flex-col h-full w-full bg-white">
      <div className="px-8 pt-8 pb-2">
        <button
          className="text-blue-700 underline text-base font-medium mb-4"
          onClick={() => window.history.back()}
        >
          ← Back to roles
        </button>
        <h1 className="text-3xl font-bold text-black mb-2">Role: {roleName}</h1>
        <div className="text-lg text-gray-600">Detailed information about the <b>{roleName}</b> role will appear here.</div>
      </div>
    </div>
  );
}

type ColumnKey = "name" | "description" | "users";
const DEFAULT_VISIBLE: Record<ColumnKey, boolean> = {
  name: true,
  description: true,
  users: true,
};
const DEFAULT_ORDER: ColumnKey[] = ["name", "description", "users"];
const PANEL_WIDTH = 340;
const PAGE_SIZE_OPTIONS = [25, 50, 100];

// Permissions data for the Permissions tab and Add Role modal
const PERMISSIONS = [
  {
    key: "manage_phone_system",
    label: "Manage phone system",
    info: true,
    children: [
      {
        key: "manage_licenses",
        label: "Manage licenses",
        description: "Assign and revoke product licenses.",
      },
      {
        key: "manage_users",
        label: "Manage users",
        description: "Add, delete, and edit user details.",
        children: [
          {
            key: "manage_user_product_settings",
            label: "Manage user product settings",
            description: "Edit user product settings.",
          },
        ],
      },
      {
        key: "manage_user_groups",
        label: "Manage user groups",
        description: "Add, delete, and edit user groups.",
      },
      {
        key: "manage_device_groups",
        label: "Manage device groups",
        description: "Add, delete, and edit device groups.",
      },
      {
        key: "manage_settings_templates",
        label: "Manage settings templates",
        description: "Add, delete, and edit settings templates.",
        highlight: true,
      },
    ],
  },
  {
    key: "access_user_history",
    label: "Access user history, usage, and data",
    description: "View and export user history, usage and data.",
    children: [
      {
        key: "access_call_recordings",
        label: "Access call recordings",
        description: "View, listen, and export call recordings.",
      },
    ],
  },
  {
    key: "access_invoices",
    label: "Access invoices",
    description: "View invoices.",
    children: [
      {
        key: "pay_invoices",
        label: "Pay invoices",
        description: "Pay invoices.",
      },
    ],
  },
];

// Permission row with border and hover only
function PermissionRow({
  label,
  description,
  users,
  depth = 0,
  highlight = false,
  rowIndex,
}: {
  label: string;
  description?: string;
  users: number;
  depth?: number;
  highlight?: boolean;
  rowIndex: number;
}) {
  const indent = depth * 28;
  return (
    <tr
      className={`
        border-b border-gray-200 dark:border-[#23272c]
        transition-colors
        hover:bg-gray-100 dark:hover:bg-[#23272c]
        ${highlight ? "font-semibold" : ""}
      `}
      style={{ cursor: "default" }}
    >
      <td className="py-3 px-4 align-top" style={{ paddingLeft: 16 + indent, minWidth: 320 }}>
        <div className="flex flex-col">
          <span className={`text-base font-medium text-black dark:text-white`}>
            {label}
          </span>
          {description && (
            <span className="text-xs text-gray-500 dark:text-gray-400 font-normal mt-0.5">
              {description}
            </span>
          )}
        </div>
      </td>
      <td className="py-3 px-4 align-top text-right min-w-[80px]">
        <span className="text-base text-black dark:text-white">{users}</span>
      </td>
    </tr>
  );
}

function renderPermissionRows(
  permissions: any[],
  depth = 0,
  rowIndexStart = 0
): { rows: React.ReactNode[]; nextIndex: number } {
  let rows: React.ReactNode[] = [];
  let idx = rowIndexStart;
  for (const perm of permissions) {
    rows.push(
      <PermissionRow
        key={perm.label}
        label={perm.label}
        description={perm.description}
        users={perm.users}
        depth={depth}
        highlight={perm.highlight}
        rowIndex={idx}
      />
    );
    idx++;
    if (perm.children) {
      const child = renderPermissionRows(perm.children, depth + 1, idx);
      rows = rows.concat(child.rows);
      idx = child.nextIndex;
    }
  }
  return { rows, nextIndex: idx };
}

// Helper to flatten permission keys from tree
function getAllEnabledKeys(tree: any[], enabled: Record<string, boolean>): string[] {
  let keys: string[] = [];
  for (const perm of tree) {
    if (enabled[perm.key]) keys.push(perm.key);
    if (perm.children) {
      keys = keys.concat(getAllEnabledKeys(perm.children, enabled));
    }
  }
  return keys;
}

// --- Add Role Modal ---
function AddRoleModal({
  open,
  onOpenChange,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onCreate: (name: string, permissions: string[]) => void;
}) {
  const [roleName, setRoleName] = useState("");
  const [enabled, setEnabled] = useState<Record<string, boolean>>({});

  // Helper to render permission tree with toggles
  function renderPermissionToggles(perms: any[], depth = 0) {
    return perms.map((perm) => {
      const hasChildren = Array.isArray(perm.children) && perm.children.length > 0;
      const toggleId = perm.key;
      return (
        <div
          key={toggleId}
          className="pb-4"
          style={{
            marginLeft: depth * 24,
            borderLeft: depth > 0 ? "2px solid #f3f4f6" : undefined,
            paddingLeft: depth > 0 ? 12 : 0,
          }}
        >
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-1">
                <span className={`text-base font-medium text-black`}>
                  {perm.label}
                </span>
                {perm.info && (
                  <Info className="w-4 h-4 text-gray-400 ml-1" />
                )}
              </div>
              {perm.description && (
                <div className="text-xs text-gray-500 font-normal mt-0.5">
                  {perm.description}
                </div>
              )}
            </div>
            <Switch
              checked={!!enabled[toggleId]}
              onCheckedChange={(v) =>
                setEnabled((prev) => ({ ...prev, [toggleId]: v }))
              }
              aria-label={`Enable ${perm.label}`}
            />
          </div>
          {hasChildren && (
            <div className="mt-2">
              {renderPermissionToggles(perm.children, depth + 1)}
            </div>
          )}
        </div>
      );
    });
  }

  function handleCancel() {
    setRoleName("");
    setEnabled({});
    onOpenChange(false);
  }

  function handleCreate() {
    const selectedPermissions = getAllEnabledKeys(PERMISSIONS, enabled);
    onCreate(roleName.trim(), selectedPermissions);
    setRoleName("");
    setEnabled({});
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogOverlay
        style={{
          background: "rgba(255,255,255,0.75)",
          backdropFilter: "blur(2px)",
          position: "fixed",
          inset: 0,
          zIndex: 50,
        }}
      />
      <DialogContent className="max-w-lg w-full">
        <DialogHeader>
          <DialogTitle>Add role</DialogTitle>
        </DialogHeader>
        <div className="mt-2">
          <label className="block text-sm font-medium text-black mb-1" htmlFor="role-name">
            Name
          </label>
          <Input
            id="role-name"
            placeholder="Enter a role name"
            value={roleName}
            onChange={e => setRoleName(e.target.value)}
            className="mb-4"
            autoFocus
          />
        </div>
        <div className="overflow-y-auto max-h-[55vh] pr-1">
          {renderPermissionToggles(PERMISSIONS)}
        </div>
        <DialogFooter className="mt-4 flex justify-end gap-2">
          <DialogClose asChild>
            <button
              type="button"
              className="px-4 py-2 rounded border border-gray-300 bg-white text-black font-medium hover:bg-gray-100"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </DialogClose>
          <button
            type="button"
            className={`px-4 py-2 rounded bg-black text-white font-medium ${roleName.trim() ? "hover:bg-gray-900" : "opacity-50 cursor-not-allowed"}`}
            disabled={!roleName.trim()}
            onClick={handleCreate}
          >
            Create role
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// --- Main RolesAndPermissions Page ---
function RolesAndPermissionsMain({
  sideNavExpanded = true,
}: {
  sideNavExpanded?: boolean;
}) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
  const navigate = useNavigate();
  const location = useLocation();

  // Tabs logic
  const tab =
    location.pathname.endsWith("/permissions") ? "permissions" : "roles";

  // Table columns config
  const columns = [
    { key: "name", label: "Role", locked: true },
    { key: "description", label: "Description" },
    { key: "users", label: "Users" },
  ] as { key: ColumnKey; label: string; locked?: boolean }[];

  // Roles state (now mutable)
  const [roles, setRoles] = useState(INITIAL_ROLES_WITH_COUNTS);

  // Filter roles by search
  const filteredRoles = roles.filter((role) =>
    role.name.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination
  const total = filteredRoles.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const paged = filteredRoles.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  // The columns to render, in the current order
  const [visible, setVisible] = useState<Record<ColumnKey, boolean>>(DEFAULT_VISIBLE);
  const [columnOrder, setColumnOrder] = useState<ColumnKey[]>([...DEFAULT_ORDER]);
  const [panelOpen, setPanelOpen] = useState(false);

  // Add role modal state
  const [addRoleOpen, setAddRoleOpen] = useState(false);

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
  };

  // Height for sticky pagination row
  const PAGINATION_HEIGHT = 64;

  // Add role handler
  function handleAddRole(name: string, permissions: string[]) {
    setRoles((prev) => [
      ...prev,
      {
        name,
        system: false,
        description: "-",
        users: 0,
        permissions,
      },
    ]);
  }

  // --- Handle row click: navigate to role detail ---
  function handleRowClick(roleName: string) {
    // Encode role name for URL
    navigate(`/people/roles/${encodeURIComponent(roleName)}`);
  }

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white dark:bg-[#23272c] relative">
      <AddRoleModal open={addRoleOpen} onOpenChange={setAddRoleOpen} onCreate={handleAddRole} />
      <div className="flex flex-1 min-h-0 min-w-0 h-full relative" style={{ position: "relative" }}>
        {/* Main content area */}
        <div
          className="flex flex-col flex-1 min-h-0 min-w-0 h-full"
          style={{
            marginRight: panelOpen ? PANEL_WIDTH : 0,
            transition: "margin-right 0.3s cubic-bezier(.4,1,.4,1)",
          }}
        >
          {/* Page header and actions */}
          <div className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-white dark:bg-[#23272c] z-10" style={{ maxWidth: "100vw" }}>
            <div className="flex items-center justify-between mb-0 gap-4 flex-wrap max-w-full">
              <h1 className="text-3xl font-bold text-black dark:text-white">Roles &amp; permissions</h1>
              <button
                className="bg-black dark:bg-white text-white dark:text-black rounded px-4 py-2 text-base font-medium hover:bg-gray-900 dark:hover:bg-gray-200 transition flex items-center gap-2"
                type="button"
                onClick={() => setAddRoleOpen(true)}
              >
                <Plus className="w-5 h-5" />
                Create role
              </button>
            </div>
            {/* 40px space below title before tabs */}
            <div className="mt-10" />
            {/* Tabs and "Learn more" link row */}
            <div className="flex items-end justify-between mb-0 w-full">
              <Tabs
                value={tab}
                onValueChange={(v) => {
                  if (v === "roles") navigate("/people/roles");
                  else navigate("/people/roles/permissions");
                }}
                className="w-full"
              >
                <div className="flex-1 flex items-end">
                  <TabsList
                    className="flex items-end bg-transparent px-0 mb-0 border-0 rounded-none"
                    style={{
                      boxShadow: "none",
                      borderRadius: 0,
                      paddingLeft: 0,
                      justifyContent: "flex-start",
                      gap: 0,
                      minHeight: 0,
                    }}
                  >
                    <TabsTrigger
                      value="roles"
                      className={`text-base font-medium px-0 py-3 mr-8 border-b-2 ${
                        tab === "roles"
                          ? "border-b-2 border-[#316be8] text-black dark:text-white"
                          : "border-b-2 border-transparent text-gray-500 dark:text-gray-400"
                      }`}
                      style={{
                        background: "transparent",
                        boxShadow: "none",
                        borderRadius: 0,
                        minWidth: 0,
                        transition: "color 0.15s",
                        zIndex: 10,
                      }}
                    >
                      User roles
                    </TabsTrigger>
                    <TabsTrigger
                      value="permissions"
                      className={`text-base font-medium px-0 py-3 border-b-2 ${
                        tab === "permissions"
                          ? "border-b-2 border-[#316be8] text-black dark:text-white"
                          : "border-b-2 border-transparent text-gray-500 dark:text-gray-400"
                      }`}
                      style={{
                        background: "transparent",
                        boxShadow: "none",
                        borderRadius: 0,
                        minWidth: 0,
                        transition: "color 0.15s",
                        zIndex: 10,
                      }}
                    >
                      Permissions
                    </TabsTrigger>
                  </TabsList>
                  {/* Learn more link right-aligned */}
                  <div className="flex-1" />
                  <a
                    href="#"
                    className="text-blue-700 dark:text-blue-400 text-base font-medium hover:underline flex items-center gap-1 mb-2"
                    style={{ whiteSpace: "nowrap" }}
                  >
                    Learn more about roles &amp; permissions
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" className="inline ml-1">
                      <path d="M18 13v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" stroke="#316be8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <polyline points="15 3 21 3 21 9" stroke="#316be8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <line x1="10" y1="14" x2="21" y2="3" stroke="#316be8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                </div>
              </Tabs>
            </div>
            {/* Line under the tab row */}
            <div
              style={{
                width: "100%",
                height: 1,
                background: "var(--tw-border-opacity,1) #e5e7eb",
                marginTop: 0,
                marginBottom: 0,
              }}
            />
          </div>
          {/* Tabs content */}
          <Tabs
            value={tab}
            onValueChange={(v) => {
              if (v === "roles") navigate("/people/roles");
              else navigate("/people/roles/permissions");
            }}
            className="w-full"
          >
            <TabsContent value="roles" className="pt-4 flex-1 flex flex-col">
              {/* Search bar and modify table icon */}
              <div className="flex items-center mb-4 relative px-6">
                <div className="relative w-80">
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
                <div className="flex-1" />
                {sideNavExpanded && (
                  <button
                    type="button"
                    className="p-2 rounded hover:bg-gray-100 dark:hover:bg-[#23272c] transition"
                    aria-label="Modify table"
                    onClick={() => setPanelOpen(true)}
                  >
                    <SlidersHorizontal className="w-5 h-5 text-blue-700 dark:text-blue-400" />
                  </button>
                )}
              </div>
              {/* Main content area: table */}
              <div
                className="flex-1 flex flex-col min-h-0 min-w-0 px-6 pb-6"
              >
                <div className="w-full overflow-hidden bg-white dark:bg-[#23272c] max-w-full min-h-0 flex-1 flex flex-col" style={{ minWidth: 400 }}>
                  <table className="w-full text-sm" style={{ minWidth: 700 }}>
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-[#23272c]">
                        {columnOrder.map((colKey) => {
                          if (!visible[colKey]) return null;
                          const col = columns.find(c => c.key === colKey)!;
                          return (
                            <th
                              key={colKey}
                              className="text-left font-bold py-3 px-4 bg-white dark:bg-[#23272c] text-black dark:text-white"
                            >
                              {col.label}
                            </th>
                          );
                        })}
                      </tr>
                    </thead>
                    <tbody>
                      {paged.map((role, idx) => (
                        <tr
                          key={role.name}
                          className={
                            "border-b last:border-b-0 border-gray-200 dark:border-[#23272c] transition-colors " +
                            "hover:bg-blue-50 dark:hover:bg-[#23272c] cursor-pointer"
                          }
                          style={{ height: 56 }}
                          tabIndex={0}
                          onClick={() => handleRowClick(role.name)}
                          onKeyDown={e => {
                            if (e.key === "Enter" || e.key === " ") handleRowClick(role.name);
                          }}
                          aria-label={`View details for ${role.name}`}
                        >
                          {columnOrder.map((colKey) => {
                            if (!visible[colKey]) return null;
                            if (colKey === "name") {
                              return (
                                <td key={colKey} className="py-3 px-4 min-w-[220px] align-middle">
                                  <div className="flex items-center gap-2 h-full">
                                    <span className="font-medium text-black dark:text-white">{role.name}</span>
                                    {role.system && (
                                      <span className="inline-block bg-gray-100 dark:bg-[#23272c] text-gray-700 dark:text-gray-300 text-xs font-medium rounded px-2 py-0.5 ml-1" style={{letterSpacing: 0}}>
                                        System
                                      </span>
                                    )}
                                  </div>
                                </td>
                              );
                            }
                            if (colKey === "description") {
                              return (
                                <td key={colKey} className="py-3 px-4 min-w-[320px] align-middle">
                                  <div className="flex items-center h-full">
                                    <span className="text-black dark:text-white">{role.description}</span>
                                  </div>
                                </td>
                              );
                            }
                            if (colKey === "users") {
                              return (
                                <td key={colKey} className="py-3 px-4 min-w-[80px] align-middle">
                                  <div className="flex items-center h-full">
                                    <span className="text-black dark:text-white">{role.users}</span>
                                  </div>
                                </td>
                              );
                            }
                            return null;
                          })}
                        </tr>
                      ))}
                      {paged.length === 0 && (
                        <tr>
                          <td colSpan={columnOrder.filter(k => visible[k]).length} className="text-center py-8 text-gray-400 dark:text-gray-500">
                            No roles found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                {/* Sticky Pagination at the very bottom, matching Users table */}
                <div
                  className="sticky bottom-0 w-full z-40 bg-white dark:bg-[#23272c] border-t border-gray-200 dark:border-[#23272c] flex items-center justify-between mt-2 flex-wrap gap-2 px-0 py-3"
                  style={{
                    minHeight: PAGINATION_HEIGHT - 16,
                  }}
                >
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
                      : `${(page - 1) * rowsPerPage + 1}-${Math.min(pageCount, total)} of ${total}`}
                  </div>
                  <div className="flex items-center gap-1 pr-2">
                    <button
                      className="rounded-full text-black dark:text-white px-2 py-1 hover:bg-gray-100 dark:hover:bg-[#23272c] disabled:opacity-50"
                      disabled={page === 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      aria-label="Previous page"
                      type="button"
                    >
                      <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </button>
                    <span className="text-sm text-black dark:text-white">{`Page ${page}/${pageCount || 1}`}</span>
                    <button
                      className="rounded-full text-black dark:text-white px-2 py-1 hover:bg-gray-100 dark:hover:bg-[#23272c] disabled:opacity-50"
                      disabled={page === pageCount || pageCount === 0}
                      onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                      aria-label="Next page"
                      type="button"
                    >
                      <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </button>
                  </div>
                </div>
              </div>
            </TabsContent>
            {/* Permissions tab: remove flex-1/flex so table only takes needed space */}
            <TabsContent value="permissions" className="min-h-0 min-w-0 px-6 pb-6 pt-0">
              {/* 20px space between tab row and permissions table */}
              <div style={{ height: 20 }} />
              <div className="w-full overflow-hidden bg-white dark:bg-[#23272c] max-w-full min-h-0 flex flex-col" style={{ minWidth: 400 }}>
                <table className="w-full text-sm" style={{ minWidth: 700 }}>
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-[#23272c]">
                      <th className="text-left font-bold py-3 px-4 bg-white dark:bg-[#23272c] text-black dark:text-white min-w-[320px]">
                        Permission
                      </th>
                      <th className="text-right font-bold py-3 px-4 bg-white dark:bg-[#23272c] text-black dark:text-white min-w-[80px]">
                        Users with permission
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {renderPermissionRows(PERMISSIONS).rows}
                  </tbody>
                </table>
              </div>
            </TabsContent>
          </Tabs>
        </div>
        {/* RightPanel as sibling, absolutely positioned for full height */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            height: "100%",
            width: PANEL_WIDTH,
            minWidth: PANEL_WIDTH,
            maxWidth: PANEL_WIDTH,
            zIndex: 30,
            pointerEvents: panelOpen ? "auto" : "none",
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
    </div>
  );
}

// --- Main Export: Handles routing for roles detail ---
export default function RolesAndPermissions(props: { sideNavExpanded?: boolean }) {
  // Use react-router-dom's Routes/Route to handle /people/roles/:roleName
  return (
    <Routes>
      <Route path="/" element={<RolesAndPermissionsMain {...props} />} />
      <Route
        path=":roleName"
        element={
          <RoleDetail
            roleName={
              decodeURIComponent(
                window.location.pathname.split("/").pop() || ""
              )
            }
          />
        }
      />
      {/* Permissions tab is handled in the main page */}
    </Routes>
  );
}