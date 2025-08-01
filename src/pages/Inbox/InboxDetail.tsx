import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Pencil, ExternalLink, MoreVertical, X } from "lucide-react";

// Mock data for demo
const MOCK_INBOXES = [
  { id: 1, name: "After Hours Responses", phoneNumbers: ["+1 833 883 9078", "+18338839078"] },
  { id: 2, name: "Omnichannel Inbox", phoneNumbers: ["+1 385 243 0908"] },
];

const MOCK_TEAM = [
  { id: 1, name: "Adam Batchelder", email: "adam.batchelder@goto.com", initials: "AB", color: "#d32f2f" },
  { id: 2, name: "Admin User", email: "g2c-boss-child-zjejdix.com", initials: "AU", color: "#388e3c" },
  { id: 3, name: "Agent 1", email: "agentone@mailinator.com", initials: "A1", color: "#0288d1" },
  { id: 4, name: "Agent 10", email: "agentten@mailinator.com", initials: "A1", color: "#7b1fa2" },
  { id: 5, name: "Agent 11", email: "agenteleven@mailinator.com", initials: "A1", color: "#7b1fa2" },
  { id: 6, name: "Agent 12", email: "agenttwelve@mailinator.com", initials: "A1", color: "#0288d1" },
  { id: 7, name: "Agent 13", email: "agentthirteen@mailinator.com", initials: "A1", color: "#0288d1" },
  { id: 8, name: "Agent 15", email: "agentfifteen@mailinator.com", initials: "A1", color: "#0288d1" },
  { id: 9, name: "Agent 7", email: "agentseven@mailinator.com", initials: "A1", color: "#ff9800" },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function InboxDetail() {
  const { id } = useParams<{ id: string }>();
  const inboxId = Number(id);
  const navigate = useNavigate();
  const inbox = MOCK_INBOXES.find((i) => i.id === inboxId) || MOCK_INBOXES[0];

  // Editable name
  const [name, setName] = useState(inbox.name);
  const [editingName, setEditingName] = useState(false);

  // Phone numbers
  const [phoneNumbers, setPhoneNumbers] = useState(inbox.phoneNumbers);
  const [phoneSearch, setPhoneSearch] = useState("");
  const [addNumberOpen, setAddNumberOpen] = useState(false);

  // Team
  const [teamSearch, setTeamSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"agents" | "supervisors" | "no-role" | "all">("all");
  const [checked, setChecked] = useState<{ [id: number]: { agent: boolean; supervisor: boolean } }>({});
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const total = MOCK_TEAM.length;
  const pageCount = Math.ceil(total / pageSize);

  // Filtered team
  const filteredTeam = MOCK_TEAM.filter((m) =>
    m.name.toLowerCase().includes(teamSearch.toLowerCase()) ||
    m.email.toLowerCase().includes(teamSearch.toLowerCase())
  );
  const pagedTeam = filteredTeam.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="flex flex-col h-full w-full bg-white">
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
        <Link to="/inbox" className="hover:underline text-gray-500">Inboxes</Link>
        <span>/</span>
        <span className="text-black">{name}</span>
      </div>
      {/* Header */}
      <div className="flex items-center justify-between px-8 pt-2 pb-2">
        <div className="flex items-center gap-3">
          {editingName ? (
            <form
              onSubmit={e => {
                e.preventDefault();
                setEditingName(false);
              }}
              className="flex items-center gap-2"
            >
              <Input
                value={name}
                onChange={e => setName(e.target.value)}
                className="text-3xl font-bold px-2 py-1"
                style={{ fontSize: 28, height: 40, width: 320 }}
                autoFocus
                onBlur={() => setEditingName(false)}
              />
              <Button type="submit" size="sm" className="ml-2">Save</Button>
              <Button type="button" variant="ghost" size="icon" onClick={() => setEditingName(false)}>
                <X className="w-5 h-5" />
              </Button>
            </form>
          ) : (
            <>
              <h1 className="text-3xl font-bold text-black">{name}</h1>
              <Button
                variant="ghost"
                size="icon"
                className="ml-1"
                onClick={() => setEditingName(true)}
                aria-label="Edit name"
              >
                <Pencil className="w-5 h-5 text-gray-500" />
              </Button>
            </>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="flex items-center gap-2" size="sm">
            Go to inbox <ExternalLink className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="ml-1">
            <MoreVertical className="w-6 h-6 text-gray-500" />
          </Button>
        </div>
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
                value="settings"
                className="text-base font-medium px-0 py-3 mr-8 border-b-2 data-[state=active]:border-[#316be8] data-[state=active]:text-black data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500"
              >
                Settings
              </TabsTrigger>
              <TabsTrigger
                value="channels"
                className="text-base font-medium px-0 py-3 border-b-2 data-[state=active]:border-[#316be8] data-[state=active]:text-black data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500"
              >
                Channels
              </TabsTrigger>
            </TabsList>
          </div>
          <div className="border-b border-gray-200" />
          {/* General Tab */}
          <TabsContent value="general" className="pt-6">
            {/* Phone numbers */}
            <div>
              <div className="font-semibold text-lg mb-1">Phone numbers</div>
              <div className="text-sm text-gray-500 mb-3">
                Choose numbers for sending campaigns and shared inbox messages. Team members can see messages for these numbers.
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Input
                  placeholder="Search"
                  value={phoneSearch}
                  onChange={e => setPhoneSearch(e.target.value)}
                  className="w-64"
                />
                <div className="flex-1" />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAddNumberOpen(true)}
                >
                  Add number
                </Button>
              </div>
              <div className="border rounded-lg overflow-hidden mb-6">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left font-medium px-6 py-3">Number</th>
                      <th className="text-left font-medium px-6 py-3">Name</th>
                      <th className="w-12"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {phoneNumbers
                      .filter(num => num.includes(phoneSearch))
                      .map((num, idx) => (
                        <tr key={num} className="border-t last:border-b-0 border-gray-200">
                          <td className="px-6 py-3">{num}</td>
                          <td className="px-6 py-3">{num.replace(/\D/g, "")}</td>
                          <td className="px-6 py-3">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() =>
                                setPhoneNumbers(phoneNumbers.filter((n) => n !== num))
                              }
                              aria-label="Remove"
                            >
                              <X className="w-5 h-5 text-gray-400" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
            {/* Inbox team */}
            <div>
              <div className="font-semibold text-lg mb-1">Inbox team</div>
              <div className="flex items-center gap-2 mb-2">
                <Input
                  placeholder="Search"
                  value={teamSearch}
                  onChange={e => setTeamSearch(e.target.value)}
                  className="w-64"
                />
                <div className="flex-1" />
                <div className="flex gap-2">
                  <Button
                    variant={roleFilter === "agents" ? "secondary" : "outline"}
                    size="sm"
                    onClick={() => setRoleFilter("agents")}
                  >
                    Agents
                  </Button>
                  <Button
                    variant={roleFilter === "supervisors" ? "secondary" : "outline"}
                    size="sm"
                    onClick={() => setRoleFilter("supervisors")}
                  >
                    Supervisors
                  </Button>
                  <Button
                    variant={roleFilter === "no-role" ? "secondary" : "outline"}
                    size="sm"
                    onClick={() => setRoleFilter("no-role")}
                  >
                    No role
                  </Button>
                </div>
                <div className="ml-4 text-gray-500 text-sm flex items-center">
                  <span className="mr-1">123 seats used</span>
                </div>
              </div>
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left font-medium px-6 py-3">Name</th>
                      <th className="text-left font-medium px-6 py-3">Agent</th>
                      <th className="text-left font-medium px-6 py-3">Supervisor</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pagedTeam.map((member) => (
                      <tr key={member.id} className="border-t last:border-b-0 border-gray-200">
                        <td className="px-6 py-3">
                          <div className="flex items-center gap-3">
                            <span
                              className="inline-flex items-center justify-center rounded-full font-bold text-white"
                              style={{
                                width: 36,
                                height: 36,
                                background: member.color,
                                fontSize: 16,
                                fontFamily: "sans-serif",
                                userSelect: "none",
                              }}
                            >
                              {getInitials(member.name)}
                            </span>
                            <div>
                              <div className="font-medium text-black">{member.name}</div>
                              <div className="text-xs text-gray-500">{member.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-3 text-center">
                          <input
                            type="checkbox"
                            checked={checked[member.id]?.agent || false}
                            onChange={e =>
                              setChecked((prev) => ({
                                ...prev,
                                [member.id]: {
                                  ...prev[member.id],
                                  agent: e.target.checked,
                                },
                              }))
                            }
                          />
                        </td>
                        <td className="px-6 py-3 text-center">
                          <input
                            type="checkbox"
                            checked={checked[member.id]?.supervisor || false}
                            onChange={e =>
                              setChecked((prev) => ({
                                ...prev,
                                [member.id]: {
                                  ...prev[member.id],
                                  supervisor: e.target.checked,
                                },
                              }))
                            }
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Pagination */}
              <div className="flex items-center justify-between mt-2">
                <div>
                  <select
                    value={pageSize}
                    className="border border-gray-300 rounded px-2 py-1 text-sm"
                    disabled
                  >
                    <option value={10}>Show 10</option>
                  </select>
                </div>
                <div className="text-sm text-gray-600">
                  {`${(page - 1) * pageSize + 1} - ${Math.min(page * pageSize, filteredTeam.length)} of ${filteredTeam.length}`}
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full text-black"
                    disabled={page === 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </Button>
                  <span className="text-sm text-black">{`Page ${page} of ${pageCount}`}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full text-black"
                    disabled={page === pageCount}
                    onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                  >
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
          {/* Settings/Channels tabs placeholder */}
          <TabsContent value="settings" className="pt-6">
            <div className="p-4 text-gray-500">Settings for this inbox will appear here.</div>
          </TabsContent>
          <TabsContent value="channels" className="pt-6">
            <div className="p-4 text-gray-500">Channels for this inbox will appear here.</div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}