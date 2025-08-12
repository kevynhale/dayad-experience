import React, { useState, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Info, Folder, Laptop2, ChevronLeft, ChevronRight, ChevronLeft as ArrowLeft, ChevronRight as ArrowRight, Pencil, MoreVertical, Users, Plus, ChevronDown, ChevronUp, Server, Folder as FolderIcon, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { INITIAL_USERS, INITIAL_USER_GROUPS } from "@/data/initialModel";

const STATUS_STYLES: Record<string, { bg: string }> = {
  "Active": { bg: "#eaf4ef" },
  "Inactive": { bg: "#f5f6f7" },
  "Invite sent": { bg: "#fff9e3" },
  "No products": { bg: "#fbeaec" },
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function UserProfile() {
  // Example implementation for a user profile page
  const { id } = useParams<{ id: string }>();
  const userId = Number(id);
  const user = INITIAL_USERS.find((u) => u.id === userId);
  const navigate = useNavigate();

  // For prev/next navigation
  const sorted = [...INITIAL_USERS].sort((a, b) => a.id - b.id);
  const idx = sorted.findIndex((u) => u.id === userId);
  const prev = idx > 0 ? sorted[idx - 1] : null;
  const next = idx < sorted.length - 1 ? sorted[idx + 1] : null;

  if (!user) {
    return (
      <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
        <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
          <Link to="/admin/people/users" className="hover:underline text-gray-500">Users</Link>
          <span>/</span>
          <span className="text-black">User not found</span>
        </div>
        <div className="flex flex-col items-center justify-center h-full">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">User not found</h1>
          <p className="text-gray-500 mb-4">The user you are looking for does not exist.</p>
          <Link to="/admin/people/users" className="text-blue-600 underline">Back to Users</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
        <Link to="/admin/people/users" className="hover:underline text-gray-500">Users</Link>
        <span>/</span>
        <span className="text-black">{user.name}</span>
        <span className="flex items-center gap-1 ml-2">
          <button
            className="p-1 rounded"
            disabled={!prev}
            aria-label="Previous user"
            onClick={() => prev && navigate(`/admin/people/users/${prev.id}`)}
            style={{
              color: prev ? "#2563eb" : "#9ca3af",
              opacity: prev ? 1 : 0.5,
              cursor: prev ? "pointer" : "not-allowed",
              background: "transparent",
            }}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            className="p-1 rounded"
            disabled={!next}
            aria-label="Next user"
            onClick={() => next && navigate(`/admin/people/users/${next.id}`)}
            style={{
              color: next ? "#2563eb" : "#9ca3af",
              opacity: next ? 1 : 0.5,
              cursor: next ? "pointer" : "not-allowed",
              background: "transparent",
            }}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </span>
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
          </div>
          <div className="text-base text-gray-500">
            {user.email}
          </div>
        </div>
        <div className="flex-1" />
        <Button className="bg-black text-white hover:bg-gray-900 rounded px-4 py-2 text-base font-medium mr-2">
          Edit user
        </Button>
        <Button variant="outline" className="border border-gray-300 text-black font-medium px-4 py-2 text-base rounded">
          More actions
        </Button>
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
                value="groups"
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
                Groups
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
          <TabsContent value="overview" className="">
            <div className="grid grid-cols-1 md:grid-cols-[340px_1fr] gap-6 items-start">
              {/* Details card */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col min-w-[260px] max-w-[340px]">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold text-lg">Details</span>
                  <Button variant="outline" size="sm" className="text-blue-700 border-blue-200 hover:bg-blue-50 px-3 py-1.5">
                    Edit details
                  </Button>
                </div>
                <div className="text-sm text-gray-900 mb-2">
                  <div className="mb-1"><span className="font-medium">Name</span><br />{user.name}</div>
                  <div className="mb-1"><span className="font-medium">Email</span><br />{user.email}</div>
                  <div className="mb-1"><span className="font-medium">Status</span><br />{user.status}</div>
                  <div className="mb-1"><span className="font-medium">Role</span><br />{user.role}</div>
                </div>
              </div>
              {/* Right column: user groups */}
              <div className="flex flex-col gap-6">
                {/* User groups card */}
                <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col min-h-[160px]">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-semibold text-lg">User groups</span>
                    <Button variant="outline" size="sm" className="text-blue-700 border-blue-200 hover:bg-blue-50 px-3 py-1.5">
                      + Add to group
                    </Button>
                  </div>
                  <div className="flex flex-col items-center justify-center flex-1 py-8 text-gray-400">
                    <Users className="w-8 h-8 mb-2" />
                    <span className="text-base">
                      {user.userGroups && user.userGroups.length > 0
                        ? user.userGroups.join(", ")
                        : "No user groups assigned"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="groups" className="">
            <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
              <div className="p-6">
                <h2 className="text-lg font-semibold mb-2">Groups</h2>
                <ul>
                  {user.userGroups && user.userGroups.length > 0 ? (
                    user.userGroups.map((groupName) => {
                      const group = INITIAL_USER_GROUPS.find((g) => g.name === groupName);
                      return (
                        <li key={groupName} className="mb-2">
                          {group ? (
                            <Link
                              to={`/admin/people/groups/${group.id}`}
                              className="text-blue-700 underline hover:text-blue-900"
                            >
                              {group.name}
                            </Link>
                          ) : (
                            groupName
                          )}
                        </li>
                      );
                    })
                  ) : (
                    <li>No groups assigned.</li>
                  )}
                </ul>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default UserProfile;