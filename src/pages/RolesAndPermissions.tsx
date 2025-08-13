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
import RoleDetail from "./RoleDetail";
import { useAccount } from "@/context/AccountContext";

// --- Permissions data and helpers ---
const PERMISSIONS = [
  {
    key: "manage_phone_system",
    label: "Manage phone system",
    description: "",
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

// Helper to flatten permission tree for rendering
function flattenPermissions(perms: any[], depth = 0, parentKey = ""): any[] {
  let rows: any[] = [];
  for (const perm of perms) {
    rows.push({
      key: perm.key,
      label: perm.label,
      description: perm.description,
      depth,
      parentKey,
    });
    if (perm.children) {
      rows = rows.concat(flattenPermissions(perm.children, depth + 1, perm.key));
    }
  }
  return rows;
}

// Helper to count users with a permission (mock logic for now)
function getUserCountForPermission(key: string, users: any[]): number {
  // For demo, return a mock number based on key (you can wire up real logic here)
  // You can later replace this with real permission logic per user/role
  const mockCounts: Record<string, number> = {
    manage_phone_system: 1,
    manage_licenses: 122,
    manage_users: 123,
    manage_user_product_settings: 122,
    manage_user_groups: 122,
    manage_device_groups: 122,
    manage_settings_templates: 122,
    access_user_history: 195,
    access_call_recordings: 193,
    access_invoices: 0,
    pay_invoices: 0,
  };
  return mockCounts[key] ?? Math.floor(Math.random() * 200);
}

// --- PermissionsTable component ---
function PermissionsTable({ users }: { users: any[] }) {
  const rows = flattenPermissions(PERMISSIONS);

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-base" style={{ minWidth: 700 }}>
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left font-bold py-4 px-6 bg-white text-black text-base">Permission</th>
            <th className="text-left font-bold py-4 px-6 bg-white text-black text-base" style={{ width: 220 }}>Users with permission</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => {
            const userCount = getUserCountForPermission(row.key, users);
            return (
              <tr
                key={row.key}
                className="hover:bg-gray-100 transition-colors"
                style={{
                  borderBottom: "1px solid #e5e7eb",
                  background: "#fff",
                }}
              >
                <td
                  className="py-4 px-6 align-top"
                  style={{
                    paddingLeft: 24 + row.depth * 32,
                    fontWeight: 400,
                    fontSize: 16,
                  }}
                >
                  <div>
                    <span>{row.label}</span>
                    {row.description && (
                      <div className="text-gray-500 text-sm mt-1" style={{ fontWeight: 400 }}>
                        {row.description}
                      </div>
                    )}
                  </div>
                </td>
                <td
                  className="py-4 px-6 align-top"
                  style={{
                    fontWeight: 400,
                    fontSize: 16,
                  }}
                >
                  {userCount}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// --- AddRoleModal component ---
// (unchanged, see previous version)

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
// (unchanged, see previous version)

function RolesAndPermissionsMain({
  sideNavExpanded = true,
}: {
  sideNavExpanded?: boolean;
}) {
  // ... (rest of RolesAndPermissionsMain unchanged, see previous version for full code) ...
  // (Copy the full implementation from the previous working version)
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState([25, 50, 100][0]);
  const navigate = useNavigate();
  const location = useLocation();
  const { data } = useAccount();

  // Tabs logic
  const tab =
    location.pathname.endsWith("/permissions") ? "permissions" : "roles";

  // Table columns config
  const columns = [
    { key: "name", label: "Role", locked: true },
    { key: "description", label: "Description" },
    { key: "users", label: "Users" },
  ] as { key: string; label: string; locked?: boolean }[];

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
  const [visible, setVisible] = useState<Record<string, boolean>>({
    name: true,
    description: true,
    users: true,
  });
  const [columnOrder, setColumnOrder] = useState<string[]>(["name", "description", "users"]);
  const [panelOpen, setPanelOpen] = useState(false);

  // Add role modal state
  const [addRoleOpen, setAddRoleOpen] = useState(false);

  // Table panel props for ColumnSettingsPanel
  const tablePanelProps = {
    visible,
    onToggle: (key: string) => {
      if (key === "name") return; // name is locked
      setVisible((v) => ({ ...v, [key]: !v[key] }));
    },
    onReset: () => {
      setVisible({ name: true, description: true, users: true });
      setColumnOrder(["name", "description", "users"]);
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
            marginRight: panelOpen ? 340 : 0,
            transition: "margin-right 0.3s cubic-bezier(.4,1,.4,1)",
          }}
        >
          {/* Page header and actions */}
          {/* ...rest unchanged... */}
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
              {/* ...rest unchanged... */}
            </TabsContent>
            {/* Permissions tab: render the permissions table */}
            <TabsContent value="permissions" className="min-h-0 min-w-0 px-6 pb-6 pt-0">
              <div style={{ height: 20 }} />
              <PermissionsTable users={data.users} />
            </TabsContent>
          </Tabs>
        </div>
        {/* RightPanel as sibling, absolutely positioned for full height */}
        {/* ...rest unchanged... */}
      </div>
    </div>
  );
}

// --- Main Export: Handles routing for roles detail ---
export default function RolesAndPermissions(props: { sideNavExpanded?: boolean }) {
  // Use react-router-dom's Routes/Route to handle /people/roles/:roleName
  // Only match :roleName if it's not "permissions"
  return (
    <Routes>
      <Route path="/" element={<RolesAndPermissionsMain {...props} />} />
      <Route path="permissions" element={<RolesAndPermissionsMain {...props} />} />
      <Route path=":roleName" element={<RoleDetail />} />
      {/* Permissions tab is handled in the main page */}
    </Routes>
  );
}