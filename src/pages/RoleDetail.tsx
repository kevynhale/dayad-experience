import React, { useState, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { INITIAL_ROLES_WITH_COUNTS } from "@/data/initialModel";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Info, Lock, ChevronDown, RefreshCw } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useAccount } from "@/context/AccountContext";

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
              <Info className="w-4 h-4 text-gray-400" title="Info" />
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
  const { roleName } = useParams<{ roleName: string }>();
  const navigate = useNavigate();
  const { data } = useAccount();

  // Find role by name (case-insensitive)
  const role = INITIAL_ROLES_WITH_COUNTS.find(
    (r) => r.name.toLowerCase() === decodeURIComponent(roleName || "").toLowerCase()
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
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
        <Link to="/people" className="hover:underline text-gray-500">People</Link>
        <span>/</span>
        <Link to="/people/roles" className="hover:underline text-blue-600">Roles</Link>
        <span>/</span>
        <span className="text-black">{role.name}</span>
      </div>
      {/* Header */}
      <div className="flex items-center justify-between px-8 pt-2 pb-2">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-bold text-black">{role.name}</h1>
            {role.system && (
              <span className="ml-2 px-2 py-1 rounded bg-gray-100 text-gray-700 text-xs font-semibold border border-gray-200">
                System role
              </span>
            )}
          </div>
          <div className="text-lg text-gray-500 mt-1">{usersWithRole.length} users</div>
        </div>
        <div>
          <button
            className="bg-black text-white rounded px-4 py-2 text-base font-semibold flex items-center gap-2"
            type="button"
          >
            Add user
            <ChevronDown className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>
      {/* Tabs */}
      <div className="px-8">
        <Tabs defaultValue="overview" className="w-full">
          <div className="flex items-end">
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
                value="overview"
                className="text-base font-medium px-0 py-3 mr-8 border-b-2 data-[state=active]:border-[#316be8] data-[state=active]:text-black data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500"
                style={{
                  background: "transparent",
                  boxShadow: "none",
                  borderRadius: 0,
                  minWidth: 0,
                  transition: "color 0.15s",
                  zIndex: 10,
                }}
              >
                Overview
              </TabsTrigger>
              <TabsTrigger
                value="users"
                className="text-base font-medium px-0 py-3 border-b-2 data-[state=active]:border-[#316be8] data-[state=active]:text-black data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500"
                style={{
                  background: "transparent",
                  boxShadow: "none",
                  borderRadius: 0,
                  minWidth: 0,
                  transition: "color 0.15s",
                  zIndex: 10,
                }}
              >
                Users
              </TabsTrigger>
            </TabsList>
          </div>
          {/* Divider line under the tab row */}
          <div
            style={{
              width: "100%",
              height: 1,
              background: "#e5e7eb",
              marginTop: 0,
              marginBottom: 0,
            }}
          />
          <TabsContent value="overview" className="pt-8">
            <div className="grid grid-cols-1 md:grid-cols-[340px_1fr] gap-6 items-start">
              {/* Details card */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col min-w-[260px] max-w-[340px]">
                <div className="font-semibold text-lg mb-4">Details</div>
                <div className="mb-2">
                  <div className="text-xs text-gray-500 font-medium mb-0.5">Name</div>
                  <div className="text-base text-black">{role.name}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium mb-0.5">Description</div>
                  <div className="text-base text-black">{role.description}</div>
                </div>
              </div>
              {/* Permissions card */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col min-h-[160px]">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold text-lg">Permissions</span>
                  {role.system && (
                    <span className="flex items-center gap-1 text-xs text-gray-500">
                      <Lock className="w-4 h-4 mr-1" />
                      System roles cannot be modified
                    </span>
                  )}
                </div>
                <div>
                  {renderPermissions(PERMISSIONS)}
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="users" className="pt-2">
            <div className="flex flex-col h-[calc(100vh-220px)] min-h-[320px] bg-white rounded-lg" style={{
              borderBottom: "1px solid #e5e7eb",
              borderTop: "none",
              borderLeft: "none",
              borderRight: "none",
              boxShadow: "none",
            }}>
              {/* Search and table header */}
              <div className="flex items-center px-6 py-3 border-b border-gray-200">
                <input
                  className="w-72 border border-gray-200 rounded px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200 bg-gray-50"
                  placeholder="Search..."
                  value={search}
                  onChange={e => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  aria-label="Search users"
                />
                <div className="flex-1" />
              </div>
              {/* Table body (scrollable) */}
              <div className="flex-1 min-h-0 overflow-y-auto">
                <table className="w-full text-base">
                  <thead className="sticky top-0 z-10 bg-white">
                    <tr className="border-b border-gray-200">
                      <th className="text-left font-medium px-6 py-3 cursor-pointer select-none" onClick={() => setSortAsc((v) => !v)}>
                        <span className="inline-flex items-center gap-1">
                          {sortAsc ? (
                            <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M7 14l5-5 5 5" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          ) : (
                            <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                          )}
                          Name
                        </span>
                      </th>
                      <th className="text-left font-medium px-6 py-3">Email</th>
                      <th className="text-left font-medium px-6 py-3">
                        <span className="inline-flex items-center gap-1">
                          Status
                          <Info className="w-4 h-4 text-gray-400" />
                        </span>
                      </th>
                      <th className="text-left font-medium px-6 py-3">Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paged.length === 0 && (
                      <tr>
                        <td colSpan={4} className="text-center py-8 text-gray-400">
                          No users found.
                        </td>
                      </tr>
                    )}
                    {paged.map((user) => (
                      <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                        <td className="px-6 py-3 flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            {user.avatar ? (
                              <AvatarImage src={user.avatar} alt={user.name} />
                            ) : (
                              <AvatarFallback>
                                {getInitials(user.name)}
                              </AvatarFallback>
                            )}
                          </Avatar>
                          <span className="font-medium text-black">{user.name}</span>
                        </td>
                        <td className="px-6 py-3">{user.email}</td>
                        <td className="px-6 py-3">
                          <StatusBadge status={user.status} />
                        </td>
                        <td className="px-6 py-3">{user.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Sticky Pagination */}
              <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-10 flex items-center justify-between mt-2 flex-wrap gap-2 px-6 py-3" style={{ minHeight: 56 }}>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Rows per page</span>
                  <select
                    className="border border-gray-300 rounded px-2 py-1 text-sm bg-white text-gray-900"
                    value={rowsPerPage}
                    onChange={e => {
                      setRowsPerPage(Number(e.target.value));
                      setPage(1);
                    }}
                  >
                    {[10, 25, 50, 100].map(n => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </div>
                <div className="text-sm text-gray-600">
                  {total === 0
                    ? "0"
                    : `${(page - 1) * rowsPerPage + 1}-${Math.min(page * rowsPerPage, total)} of ${total}`}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    className="rounded-full text-black px-2 py-1 hover:bg-gray-100 disabled:opacity-50"
                    disabled={page === 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    aria-label="Previous page"
                    type="button"
                  >
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                  <span className="text-sm text-black">{`Page ${page} / ${pageCount}`}</span>
                  <button
                    className="rounded-full text-black px-2 py-1 hover:bg-gray-100 disabled:opacity-50"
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
        </Tabs>
      </div>
    </div>
  );
}