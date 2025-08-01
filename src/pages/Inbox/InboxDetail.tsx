import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { INITIAL_USERS } from "@/data/initialModel";
import { INBOXES } from "@/components/InboxTable";
import { Plus, X, ChevronLeft, ChevronRight, Pencil, ExternalLink, MoreVertical, Phone } from "lucide-react";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const ROLE_FILTERS = [
  { label: "Agents", value: "agent" },
  { label: "Supervisors", value: "supervisor" },
  { label: "No role", value: "none" },
];

export default function InboxDetail() {
  const { id } = useParams<{ id: string }>();
  const inboxId = Number(id);
  const inbox = INBOXES.find((i) => i.id === inboxId);
  const navigate = useNavigate();

  // For prev/next navigation
  const sorted = [...INBOXES].sort((a, b) => a.id - b.id);
  const idx = sorted.findIndex((i) => i.id === inboxId);
  const prev = idx > 0 ? sorted[idx - 1] : null;
  const next = idx < sorted.length - 1 ? sorted[idx + 1] : null;

  // Team table state
  const [teamSearch, setTeamSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"agent" | "supervisor" | "none" | "all">("all");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Build a lookup for agent/supervisor roles for each user in this inbox
  const teamMap: Record<number, { agent: boolean; supervisor: boolean }> = {};
  if (inbox && Array.isArray(inbox.team)) {
    for (const member of inbox.team) {
      teamMap[member.id] = {
        agent: !!member.agent,
        supervisor: !!member.supervisor,
      };
    }
  }

  // Show all users, with their agent/supervisor status for this inbox
  let allUsers = INITIAL_USERS.map((user) => ({
    ...user,
    agent: teamMap[user.id]?.agent ?? false,
    supervisor: teamMap[user.id]?.supervisor ?? false,
  }));

  // Filtering
  let filteredUsers = allUsers;
  if (teamSearch) {
    filteredUsers = filteredUsers.filter(
      (user) =>
        user.name.toLowerCase().includes(teamSearch.toLowerCase()) ||
        user.email.toLowerCase().includes(teamSearch.toLowerCase())
    );
  }
  if (roleFilter === "agent") filteredUsers = filteredUsers.filter((u) => u.agent);
  if (roleFilter === "supervisor") filteredUsers = filteredUsers.filter((u) => u.supervisor);
  if (roleFilter === "none") filteredUsers = filteredUsers.filter((u) => !u.agent && !u.supervisor);

  const total = filteredUsers.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const pagedUsers = filteredUsers.slice((page - 1) * pageSize, page * pageSize);

  if (!inbox) {
    return (
      <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
        <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
          <Link to="/inbox" className="hover:underline text-gray-500">Inboxes</Link>
          <span>/</span>
          <span className="text-black">Inbox not found</span>
        </div>
        <div className="flex flex-col items-center justify-center h-full">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Inbox not found</h1>
          <p className="text-gray-500 mb-4">The inbox you are looking for does not exist.</p>
          <Link to="/inbox/inboxes" className="text-blue-600 underline">Back to Inboxes</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
      {/* Top header */}
      <div className="px-8 pt-8 pb-2">
        <div className="flex items-center text-sm text-gray-500 gap-2 mb-2">
          <Link to="/inbox/inboxes" className="hover:underline text-blue-600">Inboxes</Link>
          <span>/</span>
          <span className="text-black">{inbox.name}</span>
          <span className="flex items-center gap-1 ml-2">
            <button
              className="p-1 rounded"
              disabled={!prev}
              aria-label="Previous inbox"
              onClick={() => prev && navigate(`/inbox/inboxes/${prev.id}`)}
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
              aria-label="Next inbox"
              onClick={() => next && navigate(`/inbox/inboxes/${next.id}`)}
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
        <div className="flex items-center gap-4">
          <h1 className="text-4xl font-bold text-black flex items-center">
            {inbox.name}
            <button className="ml-2 p-1 rounded hover:bg-gray-100" aria-label="Edit name">
              <Pencil className="w-5 h-5 text-gray-500" />
            </button>
          </h1>
          <div className="flex-1" />
          <Button
            variant="outline"
            className="border border-gray-300 text-black font-medium px-4 py-2 text-base rounded flex items-center gap-2"
          >
            Go to inbox
            <ExternalLink className="w-4 h-4 ml-1" />
          </Button>
          <Button
            variant="ghost"
            className="ml-2 px-2 py-2 text-black"
            style={{ minWidth: 40, minHeight: 40 }}
          >
            <MoreVertical className="w-6 h-6" />
          </Button>
        </div>
      </div>
      {/* Tabs */}
      <div className="px-0 border-b border-gray-200">
        <Tabs defaultValue="general" className="w-full">
          <div className="flex items-end">
            <TabsList className="flex items-end bg-transparent px-8 mb-0 border-0 rounded-none">
              <TabsTrigger
                value="general"
                className="text-base font-medium px-0 py-3 mr-8 border-b-2 data-[state=active]:border-black data-[state=active]:text-black data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500"
              >
                General
...3
              </TabsTrigger>
              <TabsTrigger
                value="settings"
                className="text-base font-medium px-0 py-3 mr-8 border-b-2 data-[state=active]:border-black data-[state=active]:text-black data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500"
              >
                Settings
              </TabsTrigger>
              <TabsTrigger
                value="channels"
                className="text-base font-medium px-0 py-3 border-b-2 data-[state=active]:border-black data-[state=active]:text-black data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500"
              >
                Channels
              </TabsTrigger>
            </TabsList>
          </div>
        </Tabs>
      </div>
      {/* Tab content */}
      <div className="px-8 pt-6 flex-1 min-h-0">
        <Tabs defaultValue="general" className="w-full h-full flex flex-col min-h-0">
          {/* General Tab */}
          <TabsContent value="general" className="w-full flex flex-col min-h-0 h-full">
            {/* Phone numbers section */}
            <div className="mb-8">
              <div className="text-lg font-semibold mb-1">Phone numbers</div>
              <div className="text-sm text-gray-500 mb-3">
                Choose numbers for sending campaigns and shared inbox messages. Team members can see messages for these numbers.
              </div>
              <div className="flex items-center gap-2 mb-3">
                <input
                  className="w-64 border border-gray-300 rounded px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
                  placeholder="Search"
                  disabled
                />
                <div className="flex-1" />
                <Button
                  variant="outline"
                  className="border border-gray-300 text-black font-medium px-4 py-2 text-base rounded"
                  type="button"
                  disabled
                >
                  Add number
                </Button>
              </div>
              <div className="border rounded-lg overflow-hidden mb-2">
                {inbox.channels && inbox.channels.length > 0 ? (
                  <table className="w-full text-base">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="text-left font-medium px-6 py-3 w-1/2">Number</th>
                        <th className="text-left font-medium px-6 py-3 w-1/2">Name</th>
                        <th className="text-right font-medium px-6 py-3 w-12"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {inbox.channels
                        .filter((ch) => ch.type === "phone")
                        .map((ch, idx) => (
                          <tr key={ch.number} className="border-b last:border-b-0 border-gray-100">
                            <td className="px-6 py-3 flex items-center gap-2">
                              <Phone className="w-4 h-4 text-blue-700" />
                              {ch.number}
                            </td>
                            <td className="px-6 py-3">{ch.name}</td>
                            <td className="px-6 py-3 text-right">
                              <button
                                className="p-1 rounded hover:bg-gray-100"
                                aria-label="Remove"
                                disabled
                              >
                                <X className="w-5 h-5 text-gray-400" />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="text-gray-400 text-center py-8">No phone numbers assigned.</div>
                )}
              </div>
            </div>
            {/* Inbox team section */}
            {/* ...rest of the file unchanged... */}
</TabsContent>
{/* ...rest of the file unchanged... */}
</Tabs>
</div>
</div>
);
}

// Simple chevron down icon for table header
function ChevronDownIcon() {
  return (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
      <path d="M6 9l6 6 6-6" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}