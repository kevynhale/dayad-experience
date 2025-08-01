import React from "react";
import { useParams, Link } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Info, User, Users, Folder, Laptop2, ChevronLeft } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { INITIAL_USERS } from "./Users";

// Status badge color and style mapping (same as UserTable)
const STATUS_STYLES: Record<string, { bg: string; color?: string }> = {
  "Active": { bg: "#eaf4ef", color: "#222" },
  "Inactive": { bg: "#f5f6f7", color: "#222" },
  "Invite sent": { bg: "#fff9e3", color: "#222" },
  "No products": { bg: "#fbeaec", color: "#222" },
};

// Helper to get initials
function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function UserProfile() {
  const { id } = useParams<{ id: string }>();
  const user = INITIAL_USERS.find((u) => u.id === Number(id));

  if (!user) {
    return (
      <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
        <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
          <Link to="/people" className="hover:underline text-gray-500">People</Link>
          <span>/</span>
          <Link to="/people/users" className="hover:underline text-gray-500">Users</Link>
          <span>/</span>
          <span className="text-black">User not found</span>
        </div>
        <div className="flex flex-col items-center justify-center h-full">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">User not found</h1>
          <p className="text-gray-500 mb-4">The user you are looking for does not exist.</p>
          <Link to="/people/users" className="text-blue-600 underline">Back to Users</Link>
        </div>
      </div>
    );
  }

  // Get status style
  const statusStyle = STATUS_STYLES[user.status] || { bg: "#f5f6f7", color: "#222" };

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
        <Link to="/people" className="hover:underline text-gray-500">People</Link>
        <span>/</span>
        <Link to="/people/users" className="hover:underline text-gray-500">Users</Link>
        <span>/</span>
        <span className="text-black">{user.name}</span>
        <ChevronLeft className="w-4 h-4 ml-2 text-gray-400" />
      </div>
      {/* Header */}
      <div className="flex items-center gap-6 px-8 pt-2 pb-4">
        <Avatar className="w-16 h-16">
          {user.avatar ? (
            <AvatarImage src={user.avatar} alt={user.name} />
          ) : (
            <AvatarFallback>
              {getInitials(user.name)}
            </AvatarFallback>
          )}
        </Avatar>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-black">{user.name}</h1>
            <span
              className="inline-block text-xs font-medium rounded px-2 py-0.5 ml-1"
              style={{
                background: statusStyle.bg,
                color: statusStyle.color,
                minWidth: 0,
                border: "none",
                letterSpacing: 0,
                lineHeight: "20px",
                whiteSpace: "nowrap",
              }}
            >
              {user.status}
            </span>
          </div>
          <div className="text-base text-gray-500">{user.email}</div>
        </div>
      </div>
      {/* Tabs - match Roles & Permissions page */}
      <div className="px-8">
        <Tabs defaultValue="overview" className="w-full">
          <div className="flex items-end">
            <TabsList
              className="flex items-end bg-transparent px-0 border-0 rounded-none"
              style={{
                boxShadow: "none",
                borderRadius: 0,
                paddingLeft: 0,
                justifyContent: "flex-start",
                gap: 0,
                minHeight: 0,
                marginBottom: 0,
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
                value="products"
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
                Products
              </TabsTrigger>
              <TabsTrigger
                value="settings"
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
                Settings
              </TabsTrigger>
              <TabsTrigger
                value="history"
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
                History &amp; Health
              </TabsTrigger>
              <TabsTrigger
                value="hidden"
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
                Hidden
              </TabsTrigger>
            </TabsList>
          </div>
          {/* Divider line under the tab row, flush with tab underline */}
          <div
            style={{
              width: "100%",
              height: 1,
              background: "#e5e7eb",
              margin: 0,
              padding: 0,
            }}
          />
          <TabsContent value="overview" className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Left column: Details & Custom fields */}
              <div className="flex flex-col gap-6">
                {/* Details */}
                <div className="border rounded-lg bg-white p-5">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-semibold text-lg">Details</span>
                    <Button variant="outline" size="sm" className="text-blue-700 border-blue-200 hover:bg-blue-50 px-3 py-1.5">
                      Edit details
                    </Button>
                  </div>
                  <div className="text-sm text-gray-900 mb-2">
                    <div className="mb-1"><span className="font-medium">Name</span><br />{user.name}</div>
                    <div className="mb-1"><span className="font-medium">Email</span><br />{user.email}</div>
                    <div className="mb-1"><span className="font-medium">Role</span><br />{user.role}</div>
                    <div className="mb-1"><span className="font-medium">Preferred language</span><br />-</div>
                    <div className="mb-1"><span className="font-medium">Time zone</span><br />-</div>
                  </div>
                </div>
                {/* Custom fields */}
                <div className="border rounded-lg bg-white p-5">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-semibold text-lg">Custom fields</span>
                    <Button variant="outline" size="sm" className="text-blue-700 border-blue-200 hover:bg-blue-50 px-3 py-1.5">
                      Edit custom fields
                    </Button>
                  </div>
                  <div className="text-sm text-gray-900">
                    <div className="mb-1"><span className="font-medium">Location</span><br />-</div>
                    <div className="mb-1"><span className="font-medium">Title</span><br />-</div>
                  </div>
                </div>
              </div>
              {/* Right columns: Devices, Network probes, User groups, Billed resources */}
              <div className="md:col-span-2 flex flex-col gap-6">
                {/* Devices */}
                <div className="border rounded-lg bg-white p-5 mb-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-lg">Devices</span>
                    <Button variant="outline" size="sm" className="text-blue-700 border-blue-200 hover:bg-blue-50 px-3 py-1.5">
                      + Assign device
                    </Button>
                  </div>
                  <div className="flex flex-col items-center justify-center py-8 text-gray-400">
                    <Laptop2 className="w-8 h-8 mb-2" />
                    <span className="text-base">Assigned devices will appear here.</span>
                  </div>
                </div>
                {/* Network probes */}
                <div className="border rounded-lg bg-white p-5 mb-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-lg">Network probes</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700 bg-gray-50 rounded p-4">
                    <Info className="w-5 h-5 text-gray-500" />
                    <span className="text-sm">
                      The desktop version of the GoTo App provides powerful network testing capabilities that help troubleshoot complex network problems.{" "}
                      <a href="#" className="text-blue-700 underline">Click for more info.</a>
                    </span>
                  </div>
                </div>
                {/* User groups */}
                <div className="border rounded-lg bg-white p-5 mb-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-lg">User groups</span>
                    <Button variant="outline" size="sm" className="text-blue-700 border-blue-200 hover:bg-blue-50 px-3 py-1.5">
                      + Add to a group
                    </Button>
                  </div>
                  <Tabs defaultValue="member" className="w-full">
                    <TabsList className="flex gap-4 bg-transparent p-0 border-0 mb-2">
                      <TabsTrigger value="member" className="text-base font-medium px-0 py-2 border-b-2 border-transparent data-[state=active]:border-black data-[state=active]:text-black">
                        Member
                      </TabsTrigger>
                      <TabsTrigger value="manager" className="text-base font-medium px-0 py-2 border-b-2 border-transparent data-[state=active]:border-black data-[state=active]:text-black">
                        Group manager
                      </TabsTrigger>
                    </TabsList>
                    <TabsContent value="member" className="pt-4">
                      <div className="flex flex-col items-center justify-center py-8 text-gray-400">
                        <Users className="w-8 h-8 mb-2" />
                        <span className="text-base">Associated user groups will appear here.</span>
                      </div>
                    </TabsContent>
                    <TabsContent value="manager" className="pt-4">
                      <div className="flex flex-col items-center justify-center py-8 text-gray-400">
                        <Users className="w-8 h-8 mb-2" />
                        <span className="text-base">Associated user groups will appear here.</span>
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
                {/* Billed resources */}
                <div className="border rounded-lg bg-white p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-lg">Billed resources</span>
                  </div>
                  <div className="flex flex-col items-center justify-center py-8 text-gray-400">
                    <Folder className="w-8 h-8 mb-2" />
                    <span className="text-base">Billing information will appear here.</span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          {/* Other tabs can be filled in as needed */}
        </Tabs>
      </div>
    </div>
  );
}