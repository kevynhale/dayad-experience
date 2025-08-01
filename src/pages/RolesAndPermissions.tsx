import React, { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useNavigate, useLocation } from "react-router-dom";
import { Plus, SlidersHorizontal } from "lucide-react";
import { ColumnSettingsPanel } from "@/components/ColumnSettingsPanel";

const ROLES = [
  {
    name: "Super admin",
    system: true,
    description: "All permissions, including managing other admins.",
    users: 121,
  },
  {
    name: "Admin",
    system: true,
    description: "All permissions, except managing other admins and managing billing information.",
    users: 1,
  },
  {
    name: "Member",
    system: true,
    description: "End user. Cannot access admin console.",
    users: 90,
  },
  {
    name: "[Migrated] - Contact Center Access",
    system: false,
    description: "-",
    users: 63,
  },
  {
    name: "[Migrated] Pay invoices, View invoices, Configure billing",
    system: false,
    description: "-",
    users: 1,
  },
  {
    name: "[Migrated] - Supervisors",
    system: false,
    description: "-",
    users: 5,
  },
  {
    name: "[Migrated] View reports",
    system: false,
    description: "-",
    users: 2,
  },
  {
    name: "Customer Service",
    system: false,
    description: "-",
    users: 0,
  },
  {
    name: "Testing manager role",
    system: false,
    description: "-",
    users: 1,
  },
];

type ColumnKey = "name" | "description" | "users";
const DEFAULT_VISIBLE: Record<ColumnKey, boolean> = {
  name: true,
  description: true,
  users: true,
};
const DEFAULT_ORDER: ColumnKey[] = ["name", "description", "users"];
const PANEL_WIDTH = 340;

export default function RolesAndPermissions({
  sideNavExpanded = true,
}: {
  sideNavExpanded?: boolean;
}) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  // Tabs logic
  const tab =
    location.pathname.endsWith("/permissions") ? "permissions" : "roles";

  // Table column settings state
  const [visible, setVisible] = useState<Record<ColumnKey, boolean>>(DEFAULT_VISIBLE);
  const [columnOrder, setColumnOrder] = useState<ColumnKey[]>([...DEFAULT_ORDER]);
  const [panelOpen, setPanelOpen] = useState(false);

  // Filter roles by search
  const filteredRoles = ROLES.filter((role) =>
    role.name.toLowerCase().includes(search.toLowerCase())
  );

  // Table columns config
  const columns = [
    { key: "name", label: "Role", locked: true },
    { key: "description", label: "Description" },
    { key: "users", label: "Users" },
  ] as { key: ColumnKey; label: string; locked?: boolean }[];

  // Table panel props for ColumnSettingsPanel
  const tablePanelProps = {
    open: panelOpen,
    onOpenChange: setPanelOpen,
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

  // --- Main page content area (matches Users/Inbox) ---
  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white dark:bg-[#23272c] relative">
      <div className="flex flex-col flex-1 min-h-0 min-w-0 h-full relative">
        {/* Page header and tabs */}
        <div className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-transparent z-10" style={{ maxWidth: "100vw" }}>
          <div className="flex items-center justify-between mb-2 gap-4 flex-wrap max-w-full">
            <h1 className="text-3xl font-bold text-black dark:text-white">Roles &amp; permissions</h1>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="text-blue-700 text-base font-medium hover:underline flex items-center gap-1"
                style={{ whiteSpace: "nowrap" }}
              >
                Learn more about roles &amp; permissions
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" className="inline ml-1">
                  <path d="M18 13v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" stroke="#316be8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="15 3 21 3 21 9" stroke="#316be8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="10" y1="14" x2="21" y2="3" stroke="#316be8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <button
                className="bg-black text-white rounded px-4 py-2 text-base font-medium hover:bg-gray-900 transition flex items-center gap-2"
                type="button"
              >
                <Plus className="w-5 h-5" />
                Create role
              </button>
            </div>
          </div>
          {/* Tabs */}
          <div className="flex w-full flex-col">
            <Tabs
              value={tab}
              onValueChange={(v) => {
                if (v === "roles") navigate("/people/roles");
                else navigate("/people/roles/permissions");
              }}
              className="w-full"
            >
              <div className="relative">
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
                        : "border-b-2 border-transparent text-gray-500"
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
                        : "border-b-2 border-transparent text-gray-500"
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
                {/* Full-width gray line under tabs, blue indicator sits above, flush (no gap) */}
                <div
                  className="absolute left-0 right-0"
                  style={{
                    bottom: 0,
                    height: 1,
                    background: "#e5e7eb",
                    zIndex: 0,
                  }}
                />
              </div>
              <TabsContent value="roles" className="pt-4">
                {/* Search bar and modify table icon */}
                <div className="flex items-center mb-4 relative">
                  <div className="relative w-80">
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
                  <div className="flex-1" />
                  {sideNavExpanded && (
                    <button
                      type="button"
                      className="p-2 rounded hover:bg-gray-100 transition"
                      aria-label="Modify table"
                      onClick={() => setPanelOpen(true)}
                    >
                      <SlidersHorizontal className="w-5 h-5 text-blue-700" />
                    </button>
                  )}
                </div>
                {/* Main content area: table and panel */}
                <div className="relative flex-1 min-h-0 min-w-0 h-full">
                  <div
                    className="relative flex flex-row h-full w-full items-stretch min-h-0 min-w-0"
                  >
                    <div
                      className="relative flex-1 min-w-0 h-full"
                      style={{
                        marginRight: sideNavExpanded && panelOpen ? PANEL_WIDTH : 0,
                        transition: "margin-right 0.3s cubic-bezier(.4,1,.4,1)",
                      }}
                    >
                      <div className="w-full overflow-hidden bg-white dark:bg-[#23272c] max-w-full" style={{ minWidth: 400 }}>
                        <table className="w-full text-sm" style={{ minWidth: 700 }}>
                          <thead>
                            <tr className="border-b border-gray-200">
                              {columnOrder.map((colKey) => {
                                if (!visible[colKey]) return null;
                                const col = columns.find(c => c.key === colKey)!;
                                return (
                                  <th
                                    key={colKey}
                                    className="text-left font-bold py-3 px-4 bg-white"
                                  >
                                    {col.label}
                                  </th>
                                );
                              })}
                            </tr>
                          </thead>
                          <tbody>
                            {filteredRoles.map((role, idx) => (
                              <tr
                                key={role.name}
                                className={
                                  "border-b last:border-b-0 border-gray-200 transition-colors " +
                                  "hover:bg-gray-100"
                                }
                                style={{ height: 56 }}
                              >
                                {columnOrder.map((colKey) => {
                                  if (!visible[colKey]) return null;
                                  if (colKey === "name") {
                                    return (
                                      <td key={colKey} className="py-3 px-4 align-top min-w-[220px]">
                                        <div className="flex items-center gap-2">
                                          <span className="font-medium text-black">{role.name}</span>
                                          {role.system && (
                                            <span className="inline-block bg-gray-100 text-gray-700 text-xs font-medium rounded px-2 py-0.5 ml-1" style={{letterSpacing: 0}}>
                                              System
                                            </span>
                                          )}
                                        </div>
                                      </td>
                                    );
                                  }
                                  if (colKey === "description") {
                                    return (
                                      <td key={colKey} className="py-3 px-4 align-top min-w-[320px]">
                                        <span className="text-black">{role.description}</span>
                                      </td>
                                    );
                                  }
                                  if (colKey === "users") {
                                    return (
                                      <td key={colKey} className="py-3 px-4 align-top min-w-[80px]">
                                        <span className="text-black">{role.users}</span>
                                      </td>
                                    );
                                  }
                                  return null;
                                })}
                              </tr>
                            ))}
                            {filteredRoles.length === 0 && (
                              <tr>
                                <td colSpan={columnOrder.filter(k => visible[k]).length} className="text-center py-8 text-gray-400">
                                  No roles found.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                    {/* Column settings panel as side panel, full height of page content, flush right */}
                    {sideNavExpanded && panelOpen && (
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
                          borderLeft: "1px solid #e5e7eb",
                          background: "#fff",
                          boxShadow: "none",
                          display: "flex",
                        }}
                        className="dark:bg-[#23272c] dark:border-[#23272c]"
                      >
                        <ColumnSettingsPanel {...tablePanelProps} />
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="permissions" className="pt-4">
                <div className="p-8 text-gray-500 text-base">Permissions management coming soon.</div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}