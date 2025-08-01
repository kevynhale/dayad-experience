import React from "react";
import { useParams, Link, useNavigate } from "react-router<dyad-write path="src/pages/UserGroupProfile.tsx" description="Hide users table title and add user button in members and group manager tabs.">
import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Users, ChevronLeft } from "lucide-react";
import { INITIAL_USER_GROUPS } from "@/components/UserGroupsTable";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { UserTable } from "@/components/UserTable";
import { INITIAL_USERS, UserType } from "./Users";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function findGroupById(groups, id) {
  for (const group of groups) {
    if (group.id === id) return group;
    if (group.children) {
      const found = findGroupById(group.children, id);
      if (found) return found;
    }
  }
  return null;
}

export default function UserGroupProfile() {
  const { id } = useParams<{ id: string }>();
  const groupId = Number(id);
  const group = findGroupById(INITIAL_USER_GROUPS, groupId);
  const navigate = useNavigate();

  if (!group) {
    return (
      <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
        <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
          <Link to="/people" className="hover:underline text-gray-500">People</Link>
          <span>/</span>
          <Link to="/people/groups" className="hover:underline text-gray-500">User groups</Link>
          <span>/</span>
          <span className="text-black">Group not found</span>
        </div>
        <div className="flex flex-col items-center justify-center h-full">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">User group not found</h1>
          <p className="text-gray-500 mb-4">The user group you are looking for does not exist.</p>
          <Link to="/people/groups" className="text-blue-600 underline">Back to User Groups</Link>
        </div>
      </div>
    );
  }

  // Filter users for this group
  const memberUsers: UserType[] = INITIAL_USERS.filter(
    (u) => u.userGroups && u.userGroups.includes(group.name)
  );
  // For demo, let's say "Group manager" is anyone whose role includes "manager" or "supervisor" and is in this group
  const managerUsers: UserType[] = INITIAL_USERS.filter(
    (u) =>
      (u.role.toLowerCase().includes("manager") || u.role.toLowerCase().includes("supervisor")) &&
      u.userGroups &&
      u.userGroups.includes(group.name)
  );

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
        <Link to="/people" className="hover:underline text-gray-500">People</Link>
        <span>/</span>
        <Link to="/people/groups" className="hover:underline text-gray-500">User groups</Link>
        <span>/</span>
        <span className="text-black">{group.name}</span>
        <ChevronLeft className="w-4 h-4 ml-2 text-gray-400" />
      </div>
      {/* Header */}
      <div className="flex items-center gap-6 px-8 pt-2 pb-4">
        <span
          className="inline-flex items-center justify-center rounded-full font-bold text-white text-3xl"
          style={{
            width: 64,
            height: 64,
            background: group.color,
            fontSize: 28,
            fontFamily: "sans-serif",
            userSelect: "none",
          }}
        >
          {getInitials(group.name)}
        </span>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-black">{group.name}</h1>
          </div>
          <div className="text-base text-gray-500">
            {group.members} members &middot; {group.managers} managers
          </div>
        </div>
        <div className="flex-1" />
        <Button className="bg-black text-white hover:bg-gray-900 rounded px-4 py-2 text-base font-medium mr-2">
          Add members
        </Button>
        <Button variant="outline" className="border border-gray-300 text-black font-medium px-4 py-2 text-base rounded">
          Assign managers
        </Button>
        <Button variant="ghost" className="ml-2 px-2 py-2 text-black">
          <span className="text-2xl font-bold">⋮</span>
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
                value="members"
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
                Members
              </TabsTrigger>
              <TabsTrigger
                value="managers"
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
                Group managers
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
          <TabsContent value="overview" className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Details */}
              <div className="border rounded-lg bg-white p-5">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold text-lg">Details</span>
                  <Button variant="outline" size="sm" className="text-blue-700 border-blue-200 hover:bg-blue-50 px-3 py-1.5">
                    Edit details
                  </Button>
                </div>
                <div className="text-sm text-gray-900 mb-2">
                  <div className="mb-1"><span className="font-medium">Name</span><br />{group.name}</div>
                </div>
              </div>
              {/* Child and Parent user groups side by side */}
              <div className="md:col-span-2 flex flex-row gap-6">
                {/* Child user groups */}
                <div className="border rounded-lg bg-white p-5 flex-1 flex flex-col min-w-[0]">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-semibold text-lg">Child user groups</span>
                    <Button variant="outline" size="sm" className="text-blue-700 border-blue-200 hover:bg-blue-50 px-3 py-1.5">
                      + Add child group
                    </Button>
                  </div>
                  <div className="flex flex-col items-center justify-center flex-1 py-8 text-gray-400">
                    <Users className="w-8 h-8 mb-2" />
                    <span className="text-base">Child user groups will appear here</span>
                  </div>
                </div>
                {/* Parent user groups, floated right */}
                <div className="border rounded-lg bg-white p-5 flex-1 flex flex-col min-w-[0] justify-self-end">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-semibold text-lg">Parent user groups</span>
                    <span />
                  </div>
                  <div className="flex flex-col items-center justify-center flex-1 py-8 text-gray-400">
                    <Users className="w-8 h-8 mb-2" />
                    <span className="text-base">Parent user groups will appear here</span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="members" className="pt-6">
            <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
              <UserTable users={memberUsers} hideTitle={true} hideAddButton={true} />
            </div>
          </TabsContent>
          <TabsContent value="managers" className="pt-6">
            <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
              <UserTable users={managerUsers} hideTitle={true} hideAddButton={true} />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}