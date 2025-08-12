import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { INITIAL_USERS } from "@/data/initialModel";
import { INBOXES } from "@/data/inboxesModel";
import { Plus, X, ChevronLeft, ChevronRight, Pencil, ExternalLink, MoreVertical, Phone, ArrowRight, ExternalLink as ExtLink } from "lucide-react";
import { Switch } from "@/components/ui/switch";

// Example InboxDetail implementation
function InboxDetail() {
  const { id } = useParams<{ id: string }>();
  const inboxId = Number(id);
  const inbox = INBOXES.find((i) => i.id === inboxId);
  const navigate = useNavigate();

  if (!inbox) {
    return (
      <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
        <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
          <Link to="/admin/inbox/inboxes" className="hover:underline text-gray-500">Inboxes</Link>
          <span>/</span>
          <span className="text-black">Inbox not found</span>
        </div>
        <div className="flex flex-col items-center justify-center h-full">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Inbox not found</h1>
          <p className="text-gray-500 mb-4">The inbox you are looking for does not exist.</p>
          <Link to="/admin/inbox/inboxes" className="text-blue-600 underline">Back to Inboxes</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
        <Link to="/admin/inbox/inboxes" className="hover:underline text-gray-500">Inboxes</Link>
        <span>/</span>
        <span className="text-black">{inbox.name}</span>
      </div>
      {/* Header */}
      <div className="flex items-center gap-6 px-8 pt-2 pb-4">
        <Avatar className="w-16 h-16">
          <AvatarFallback>
            {inbox.name
              .split(" ")
              .map((n: string) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-black">{inbox.name}</h1>
          </div>
        </div>
        <div className="flex-1" />
        <Button className="bg-black text-white hover:bg-gray-900 rounded px-4 py-2 text-base font-medium mr-2">
          Edit inbox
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
            <div className="p-6">
              <h2 className="text-lg font-semibold mb-2">Inbox Overview</h2>
              <div className="text-gray-700">This is the overview for {inbox.name}.</div>
            </div>
          </TabsContent>
          <TabsContent value="settings" className="">
            <div className="p-6">
              <h2 className="text-lg font-semibold mb-2">Inbox Settings</h2>
              <div className="text-gray-700">Settings for {inbox.name} will appear here.</div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default InboxDetail;