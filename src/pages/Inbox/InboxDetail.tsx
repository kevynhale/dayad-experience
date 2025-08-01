import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Pencil, ExternalLink, MoreVertical } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { INBOXES } from "@/components/InboxTable";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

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

  const [teamSearch, setTeamSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"agent" | "supervisor" | "none" | "all">("all");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  // Filtered team
  let filteredTeam = inbox?.team ?? [];
  if (teamSearch) {
    filteredTeam = filteredTeam.filter(
      (member) =>
        member.name.toLowerCase().includes(teamSearch.toLowerCase()) ||
        member.email.toLowerCase().includes(teamSearch.toLowerCase())
    );
  }
  if (roleFilter === "agent") filteredTeam = filteredTeam.filter((m) => m.agent);
  if (roleFilter === "supervisor") filteredTeam = filteredTeam.filter((m) => m.supervisor);
  if (roleFilter === "none") filteredTeam = filteredTeam.filter((m) => !m.agent && !m.supervisor);

  // Pagination
  const total = filteredTeam.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const pagedTeam = filteredTeam.slice((page - 1) * pageSize, page * pageSize);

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
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
        <Link to="/inbox/inboxes" className="hover:underline text-blue-600">Inboxes</Link>
        <span>/</span>
        <span className="text-black">{inbox.name}</span>
      </div>
      {/* Header */}
      <div className="flex items-center gap-4 px-8 pt-2 pb-4">
        <h1 className="text-3xl font-bold text-black flex items-center">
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
          <ExternalLink className="w-4 h-4" />
          Go to inbox
        </Button>
        <Button
          variant="ghost"
          className="ml-2 px-2 py-2 text-black"
        >
          <MoreVertical className="w-6 h-6" />
        </Button>
      </div>
      {/* Tabs */}
      <div className="px-8">
        <Tabs defaultValue="general" className="w-full">
          <div className="flex items-end">
            <TabsList className="flex items-end bg-transparent px-0 mb-0 border-0 rounded-none">
              <TabsTrigger
                value="general"
                className="text-base font-medium px-0 py-3 mr-8 border-b-2 data-[state=active]:border-[#316be8] data-[state=active]:text-black data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500"
              >
                General
              </TabsTrigger>
              <TabsTrigger
                value="team"
                className="text-base font-medium px-0 py-3 border-b-2 data-[state=active]:border-[#316be8] data-[state=active]:text-black data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500"
              >
                Team
              </TabsTrigger>
            </TabsList>
          </div>
          <div className="w-full h-px bg-gray-200" />
          {/* General Tab */}
          <TabsContent value="general" className="pt-6">
            <div className="mb-8">
              <div className="text-lg font-semibold mb-2">Inbox details</div>
              <div className="text-sm text-gray-500 mb-4">
                This is the <span className="font-semibold">{inbox.name}</span> inbox.
              </div>
            </div>
          </TabsContent>
          {/* Team Tab */}
          <TabsContent value="team" className="pt-6">
            <div>
              <div className="text-lg font-semibold mb-2">Inbox team</div>
              <div className="flex items-center gap-2 mb-3">
                <input
                  className="w-64 border border-gray-300 rounded px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
                  placeholder="Search"
                  value={teamSearch}
                  onChange={e => {
                    setTeamSearch(e.target.value);
                    setPage(1);
                  }}
                />
                <div className="flex-1" />
                {ROLE_FILTERS.map((f) => (
                  <button
                    key={f.value}
                    className={`px-4 py-1.5 rounded-full text-base font-medium border transition-colors mr-2 ${
                      roleFilter === f.value
                        ? "bg-gray-200 border-gray-400 text-black"
                        : "bg-white border-gray-300 text-gray-600 hover:bg-gray-100"
                    }`}
                    onClick={() => {
                      setRoleFilter(f.value as any);
                      setPage(1);
                    }}
                  >
                    {f.label}
                  </button>
                ))}
                <span className="text-gray-400 ml-2">{total} members</span>
              </div>
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full text-base">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="text-left font-medium px-6 py-3 w-1/3">
                        Name
                      </th>
                      <th className="text-left font-medium px-6 py-3 w-1/3">Email</th>
                      <th className="text-left font-medium px-6 py-3 w-1/6">Agent</th>
                      <th className="text-left font-medium px-6 py-3 w-1/6">Supervisor</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pagedTeam.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="text-center py-8 text-gray-400">
                          No team members found.
                        </td>
                      </tr>
                    ) : (
                      pagedTeam.map((member, idx) => (
                        <tr key={member.email} className="border-b last:border-b-0 border-gray-100">
                          <td className="px-6 py-3 flex items-center gap-3">
                            <Avatar className="w-9 h-9">
                              {member.avatar ? (
                                <AvatarImage src={member.avatar} alt={member.name} />
                              ) : (
                                <AvatarFallback>
                                  {getInitials(member.name)}
                                </AvatarFallback>
                              )}
                            </Avatar>
                            <div>
                              <div className="font-semibold text-black">{member.name}</div>
                            </div>
                          </td>
                          <td className="px-6 py-3">
                            <span className="text-black">{...member.email}</span>
                          </td>
                          <td className="px-6 py-3">
                            <input type="checkbox" checked={!!member.agent} readOnly className="w-5 h-5 accent-blue-600" />
                          </td>
                          <td className="px-6 py-3">
                            <input type="checkbox" checked={!!member.supervisor} readOnly className="w-5 h-5 accent-blue-600" />
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
              {/* Pagination */}
              <div className="flex items-center justify-between mt-2 px-1">
                <div>
                  <select
                    className="border border-gray-300 rounded px-2 py-1 text-base bg-white text-gray-900"
                    value={pageSize}
                    disabled
                  >
                    <option>Show 10</option>
                  </select>
                </div>
                <div className="text-gray-600 text-base">
                  {total === 0
                    ? "0"
                    : `${(page - 1) * pageSize + 1} - ${Math.min(page * pageSize, total)} of ${total}`}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    className="rounded-full text-black px-2 py-1 hover:bg-gray-100 disabled:opacity-50"
                    disabled={page === 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    aria-label="Previous page"
                    type="button"
                  >
                    &lt;
                  </button>
                  <button
                    className="rounded-full text-black px-2 py-1 hover:bg-gray-100 disabled:opacity-50"
                    disabled={page === 1}
                    onClick={() => setPage(1)}
                    aria-label="First page"
                    type="button"
                  >
                    &lt;&lt;
                  </button>
                  <span className="text-base text-black">{`Page ${page} of ${pageCount}`}</span>
                  <button
                    className="rounded-full text-black px-2 py-1 hover:bg-gray-100 disabled:opacity-50"
                    disabled={page === pageCount}
                    onClick={() => setPage(pageCount)}
                    aria-label="Last page"
                    type="button"
                  >
                    &gt;&gt;
                  </button>
                  <button
                    className="rounded-full text-black px-2 py-1 hover:bg-gray-100 disabled:opacity-50"
                    disabled={page === pageCount}
                    onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                    aria-label="Next page"
                    type="button"
                  >
                    &gt;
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