import React, { useState, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { INITIAL_ROLES_WITH_COUNTS } from "@/data/initialModel";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Info, Lock, ChevronDown, RefreshCw, X, ArrowLeft } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useAccount } from "@/context/AccountContext";
import { GoToGLogoIcon } from "@/components/icons/GoToGLogoIcon";
import { StyledSwitch } from "@/components/ui/StyledSwitch";

const ALL_ROLES = ['Super Admin', 'Admin', 'CC Admin', 'Agent', 'Supervisor', 'Employee', 'Manager'];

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

function renderPermissions(perms: any[], depth = 0) {
  return perms.map((perm) => (
    <div key={perm.key} className="mb-2" style={{ marginLeft: depth * 28 }}>
      <div className="flex items-start">
        <div className="flex-1">
          <div className="flex items-center gap-1">
            <span className="font-medium text-base text-black">{perm.label}</span>
            {perm.info && (
              <Info className="w-4 h-4 text-gray-400" />
            )}
          </div>
          {perm.description && (
            <div className="text-sm text-gray-500">{perm.description}</div>
          )}
        </div>
        <span className="ml-4 text-base text-gray-700 font-medium">On</span>
      </div>
      {perm.children && (
        <div className="mt-1">{renderPermissions(perm.children, depth + 1)}</div>
      )}
    </div>
  ));
}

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
  let bg = "";
  let text = "";
  let icon: React.ReactNode = null;

  if (status === "Active") {
    bg = "bg-green-50";
    text = "text-green-800";
  } else if (status === "Inactive") {
    bg = "bg-gray-100";
    text = "text-gray-700";
  } else if (status === "Invite sent") {
    bg = "bg-yellow-50";
    text = "text-yellow-900";
    icon = <RefreshCw className="w-4 h-4 ml-1 text-yellow-500 inline" />;
  } else if (status === "No products") {
    bg = "bg-red-50";
    text = "text-red-700";
  } else {
    bg = "bg-gray-100";
    text = "text-gray-700";
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${bg} ${text}`}
      style={{
        minWidth: 0,
        fontWeight: 500,
        letterSpacing: 0,
        lineHeight: "18px",
        whiteSpace: "nowrap",
      }}
    >
      {status}
      {icon}
    </span>
  );
}

export default function RoleDetail() {
  const { roleName: encodedRoleName } = useParams<{ roleName: string }>();
  const roleName = decodeURIComponent(encodedRoleName || '');
  const navigate = useNavigate();
  const { data } = useAccount();

  // Find role by name (case-insensitive)
  const role = INITIAL_ROLES_WITH_COUNTS.find(
    (r) => r.name.toLowerCase() === roleName.toLowerCase()
  );

  // Use current account's users and filter by role
  const usersWithRole = useMemo(() => {
    if (!role) return [];
    return (data.users || []).filter(
      (u) =>
        typeof u.role === "string" &&
        u.role.toLowerCase() === (role.name || "").toLowerCase()
    );
  }, [role, data.users]);

  // Table state
  const [search, setSearch] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);

  // Filter and sort
  const filtered = usersWithRole.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.status.toLowerCase().includes(search.toLowerCase())
  );
  const sorted = [...filtered].sort((a, b) =>
    sortAsc
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  );
  const total = sorted.length;
  const pageCount = Math.max(1, Math.ceil(total / rowsPerPage));
  const paged = sorted.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  if (!role) {
    return (
      <div className="p-8">
        <div className="text-lg text-gray-500">Role not found.</div>
        <button
          className="mt-4 text-blue-700 underline"
          onClick={() => navigate("/people/roles")}
        >
          Back to roles
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[200] bg-black/75 flex items-center justify-center">
      <div className="bg-white w-full h-full max-w-5xl max-h-[90vh] rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
        <header className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <GoToGLogoIcon className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold">{roleName || 'Details'}</h1>
              <p className="text-sm text-gray-500">Role Details</p>
            </div>
          </div>
          <button onClick={() => navigate("/goto-workspace")} className="p-2 rounded-full hover:bg-gray-100">
            <X className="w-6 h-6" />
          </button>
        </header>

        <div className="flex flex-1 min-h-0">
          {/* Sidebar */}
          <aside className="w-64 border-r border-gray-200 flex-shrink-0 overflow-y-auto">
            <div className="p-4">
              <h2 className="text-lg font-semibold mb-2">Roles</h2>
              <nav className="flex flex-col gap-1">
                {ALL_ROLES.map(item => (
                  <Link
                    key={item}
                    to={`/goto-workspace/role-detail/${encodeURIComponent(item)}`}
                    className={`px-3 py-2 rounded-md text-sm font-medium ${
                      roleName === item ? 'bg-gray-100 text-black' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {item}
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto p-8">
            <div className="flex items-center justify-center h-full text-gray-500">
              <p>Details for {roleName} will be displayed here.</p>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}