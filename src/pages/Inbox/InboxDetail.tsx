import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { INBOXES } from "@/components/InboxTable";
import { Plus, X, ChevronLeft, ChevronRight, Pencil, ExternalLink, MoreVertical, Phone, ArrowUp, ArrowDown, ExternalLink as ExtLink, Users } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { useAccount } from "@/context/AccountContext";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// ... rest of the code remains unchanged ...

export default function InboxDetail() {
  // ... all previous code remains unchanged ...

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
      {/* Top header */}
      <div className="px-8 pt-8 pb-2">
        {/* ... header code ... */}
      </div>
      {/* Tabs */}
      <div className="px-0 border-b border-gray-200">
        <Tabs defaultValue="general" className="w-full">
          <div className="flex items-end">
            {/* ... tab list ... */}
          </div>
        </Tabs>
      </div>
      {/* Tab content */}
      <div className="px-8 pt-6">
        <Tabs defaultValue="general" className="w-full">
          {/* General Tab */}
          <TabsContent value="general" className="w-full">
            {/* Phone numbers section */}
            <div className="mb-8">
              {/* ... phone numbers ... */}
            </div>
            {/* Inbox team section */}
            <div>
              <div className="text-lg font-semibold mb-1">Inbox team</div>
              {/* ... search/filter bar ... */}
              <div className="border rounded-md overflow-hidden">
                <table className="w-full text-base">
                  {/* ... table head and body ... */}
                </table>
                {/* Pagination */}
                <div className="bg-white border-t border-gray-200 z-10 flex items-center justify-between mt-2 flex-wrap gap-2 px-1 py-3" style={{ minHeight: 56 }}>
                  {/* ... pagination ... */}
                </div>
              </div>
              {/* Add bottom padding after the users table */}
              <div className="pb-12" />
            </div>
          </TabsContent>
          {/* Settings Tab */}
          <TabsContent value="settings" className="pt-6">
            <div className="p-8 text-gray-500">Settings for this inbox will appear here.</div>
          </TabsContent>
          {/* Channels Tab */}
          <TabsContent value="channels" className="pt-0">
            {/* ... channels content ... */}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}