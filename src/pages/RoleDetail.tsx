import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { INITIAL_ROLES_WITH_COUNTS } from "@/data/initialModel";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Info, Lock, ChevronDown } from "lucide-react";

// Permissions tree (copied from RolesAndPermissions)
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

// Helper to render permissions tree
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

export default function RoleDetail() {
  const { roleName } = useParams<{ roleName: string }>();
  const navigate = useNavigate();

  // Find role by name (case-insensitive)
  const role = INITIAL_ROLES_WITH_COUNTS.find(
    (r) => r.name.toLowerCase() === decodeURIComponent(roleName || "").toLowerCase()
  );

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
          <div className="text-lg text-gray-500 mt-1">{role.users} users</div>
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
          <TabsContent value="users" className="pt-8">
            <div className="p-8 text-gray-500">Users with this role will appear here.</div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}