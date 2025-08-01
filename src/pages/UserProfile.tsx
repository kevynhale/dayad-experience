import React from "react";
import { useParams, Link } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Info, User, Users, Folder, Laptop2, ChevronLeft } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { INITIAL_USERS } from "@/data/initialModel";

function UserProfile() {
  const { id } = useParams<{ id: string }>();
  const userId = Number(id);
  const user = INITIAL_USERS.find((u) => u.id === userId);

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
              {user.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </AvatarFallback>
          )}
        </Avatar>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-black">{user.name}</h1>
          </div>
          <div className="text-base text-gray-500">{user.email}</div>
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
                  <div className="mb-1"><span className="font-medium">Role</span><br />{user.role}</div>
                  <div className="mb-1"><span className="font-medium">Status</span><br />{user.status}</div>
                  <div className="mb-1"><span className="font-medium">Extension</span><br />{user.extension}</div>
                </div>
              </div>
              {/* Right column: placeholder cards */}
              <div className="flex flex-col gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col min-h-[160px]">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-semibold text-lg">User activity</span>
                  </div>
                  <div className="flex flex-col items-center justify-center flex-1 py-8 text-gray-400">
                    <Folder className="w-8 h-8 mb-2" />
                    <span className="text-base">User activity will appear here</span>
                  </div>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col min-h-[160px]">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-semibold text-lg">Devices</span>
                  </div>
                  <div className="flex flex-col items-center justify-center flex-1 py-8 text-gray-400">
                    <Laptop2 className="w-8 h-8 mb-2" />
                    <span className="text-base">User devices will appear here</span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="products" className="">
            <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
              <div className="p-4 text-gray-500">User's products will appear here.</div>
            </div>
          </TabsContent>
          <TabsContent value="settings" className="">
            <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
              <div className="p-4 text-gray-500">User's settings will appear here.</div>
            </div>
          </TabsContent>
          <TabsContent value="history" className="">
            <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
              <div className="p-4 text-gray-500">User's history &amp; health will appear here.</div>
            </div>
          </TabsContent>
          <TabsContent value="hidden" className="">
            <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
              <div className="p-4 text-gray-500">Hidden user data will appear here.</div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default UserProfile;