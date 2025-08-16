import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Plus, X, ChevronLeft, ChevronRight, Pencil, ExternalLink, MoreVertical, Phone, ArrowUp, ArrowDown, ExternalLink as ExtLink, Users } from "lucide-react";
import { StyledSwitch } from "@/components/ui/StyledSwitch";
import { useAccount } from "@/context/AccountContext";
import { useInboxState } from "../Inbox";
import { InboxSettingsTab } from "@/components/InboxSettingsTab";
import { Input } from "@/components/ui/input";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useUser } from "@/context/UserContext";
import { useInboxFilter } from "@/context/InboxFilterContext";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const TEAM_FILTERS = [
  { label: "Team members", value: "agent" },
  { label: "Managers", value: "supervisor" },
  { label: "No role", value: "none" },
];

const CHANNELS = [
  {
    key: "email",
    label: "Email",
    title: "Email",
    subtitle: "Connect an email account",
    type: "toggle",
    steps: [],
  },
  {
    key: "webchat",
    label: "Webchat",
    title: "WebChat",
    subtitle: "Enable webchat on this inbox queue",
    type: "toggle",
    steps: [],
  },
  {
    key: "facebook",
    label: "Facebook & Instagram",
    title: "Facebook & Instagram",
    subtitle: "Enable Messenger via Facebook Pages and Instagram",
    type: "connect",
    steps: [
      {
        title: "Log into your Facebook...",
        desc: "Make sure your account has Pages linked to it.",
      },
      {
        title: "Select the pages you'd...",
        desc: "Customers will reach out to you through those Pages.",
      },
      {
        title: "Allow GoTo full access ...",
        desc: "They are needed to manage conversations using inbox...",
      },
    ],
    note: "Facebook pages and Instagram Accounts cannot be associated with more than one inbox queue.",
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    title: "WhatsApp",
    subtitle: "Connect a WhatsApp Business Account",
    type: "connect",
    steps: [
      {
        title: "Log into Facebook",
        desc: "Make sure it's the profile you use for WhatsApp...",
      },
      {
        title: "Select your accounts",
        desc: "Choose your Meta and WhatsApp Business...",
      },
      {
        title: "Verify your number",
        desc: "Confirm the WhatsApp number to finish.",
      },
    ],
    note: "Let your team see and respond to messages from WhatsApp users.",
  },
];

export default function InboxDetail() {
  const { id } = useParams<{ id: string }>();
  const inboxId = Number(id);
  const { data } = useAccount();
  const realUsers = data.users;
  const chatAssistants = data.chatAssistants || [];
  const { inboxes, setInboxes } = useInboxState();
  const { currentUser } = useUser();
  const { setInbox } = useInboxFilter();
  const navigate = useNavigate();

  const inbox = inboxes.find((i) => i.id === inboxId);

  const [isEditingName, setIsEditingName] = useState(false);
  const [draftName, setDraftName] = useState(inbox?.name || "");
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // For prev/next navigation
  const sorted = [...inboxes].sort((a, b) => a.id - b.id);
  const idx = sorted.findIndex((i) => i.id === inboxId);
  const prev = idx > 0 ? sorted[idx - 1] : null;
  const next = idx < sorted.length - 1 ? sorted[idx + 1] : null;

  // Team table state
  const [teamSearch, setTeamSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"agent" | "supervisor" | "none" | "all">("all");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [nameSort, setNameSort] = useState<"asc" | "desc">("asc");

  // Channels tab state
  const [selectedChannel, setSelectedChannel] = useState("email");
  const [emailEnabled, setEmailEnabled] = useState(false);
  const [webchatEnabled, setWebchatEnabled] = useState(false);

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

  // Show all users, with their agent/supervisor status for this inbox (default to false if not assigned)
  const allUsers = realUsers.map((user) => ({
    ...user,
    agent: teamMap[user.id]?.agent ?? false,
    supervisor: teamMap[user.id]?.supervisor ?? false,
  }));

  // Calculate seats used: users with at least one role (agent or supervisor)
  const seatsUsed = allUsers.filter(u => u.agent || u.supervisor).length;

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

  // Sorting
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (nameSort === "asc") return a.name.localeCompare(b.name);
    return b.name.localeCompare(a.name);
  });

  const total = sortedUsers.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const pagedUsers = sortedUsers.slice((page - 1) * pageSize, page * pageSize);

  // Handler to update agent/supervisor for a user in this inbox
  function handleRoleChange(userId: number, role: "agent" | "supervisor", value: boolean) {
    setInboxes((prev) =>
      prev.map((ib) => {
        if (ib.id !== inboxId) return ib;
        // Find or add the user in the team array
        let found = ib.team.find((t) => t.id === userId);
        if (!found) {
          // Add user to team if not present
          found = {
            ...realUsers.find((u) => u.id === userId),
            agent: false,
            supervisor: false,
            initials: getInitials(realUsers.find((u) => u.id === userId)?.name || ""),
          };
          ib.team = [...ib.team, found];
        }
        found[role] = value;
        // If both roles are now false, you may want to remove from team array, but for now, keep for toggling
        return {
          ...ib,
          team: ib.team.map((t) =>
            t.id === userId ? { ...t, [role]: value } : t
          ),
        };
      })
    );
  }

  const handleNameSave = () => {
    if (inbox && draftName.trim() && draftName !== inbox.name) {
      setInboxes(prev => 
        prev.map(i => i.id === inboxId ? { ...i, name: draftName.trim() } : i)
      );
    }
    setIsEditingName(false);
  };

  const handleDeleteConfirm = () => {
    setInboxes(prev => prev.filter(i => i.id !== inboxId));
    navigate('/inbox/inboxes');
  };

  const isUserMember = inbox?.team.some(member => member.id === currentUser?.id);

  const handleGoToInbox = () => {
    if (isUserMember && inbox) {
      setInbox([inbox.id.toString()]);
      navigate('/app/inbox/all-inboxes');
    }
  };

  // --- Channels tab content ---
  function renderChannelContent() {
    const channel = CHANNELS.find((c) => c.key === selectedChannel);
    if (!channel) return null;

    if (channel.key === "email") {
      return (
        <div>
          <div className="flex items-center gap-4 mb-2">
            <span className="text-2xl font-bold">{channel.title}</span>
            <StyledSwitch checked={emailEnabled} onCheckedChange={setEmailEnabled} />
          </div>
          <div className="text-base text-gray-700 mb-6">{channel.subtitle}</div>
        </div>
      );
    }
    if (channel.key === "webchat") {
      return (
        <div>
          <div className="flex items-center gap-4 mb-2">
            <span className="text-2xl font-bold">{channel.title}</span>
            <StyledSwitch checked={webchatEnabled} onCheckedChange={setWebchatEnabled} />
          </div>
          <div className="text-base text-gray-700 mb-6">{channel.subtitle}</div>
        </div>
      );
    }
    if (channel.key === "facebook") {
      return (
        <div>
          <div className="flex items-center gap-4 mb-2">
            <span className="text-2xl font-bold">{channel.title}</span>
            <Button
              variant="outline"
              className="border border-gray-300 text-black font-medium px-4 py-2 text-base rounded flex items-center gap-2"
            >
              Connect <ExtLink className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="text-base text-gray-700 mb-1">{channel.subtitle}</div>
          <div className="text-sm text-gray-500 mb-4">{channel.note}</div>
          {/* Stepper */}
          <div className="flex items-center gap-0 mb-8 mt-4">
            {channel.steps.map((step, idx) => (
              <React.Fragment key={step.title}>
                <div className="flex flex-col items-center min-w-[180px]">
                  <div className="flex items-center justify-center w-7 h-7 rounded-full bg-blue-600 text-white font-bold mb-1">{idx + 1}</div>
                  <div className="text-sm font-medium text-black text-center truncate max-w-[160px]">{step.title}</div>
                  <div className="text-xs text-gray-500 text-center mt-0.5 truncate max-w-[160px]">{step.desc}</div>
                </div>
                {idx < channel.steps.length - 1 && (
                  <div className="h-1 w-12 bg-blue-200 mx-2 rounded" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      );
    }
    if (channel.key === "whatsapp") {
      return (
        <div>
          <div className="flex items-center gap-4 mb-2">
            <span className="text-2xl font-bold">{channel.title}</span>
            <Button
              variant="outline"
              className="border border-gray-300 text-black font-medium px-4 py-2 text-base rounded flex items-center gap-2"
            >
              Connect <ExtLink className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="text-base text-gray-700 mb-1">{channel.subtitle}</div>
          <div className="text-sm text-gray-500 mb-4">{channel.note}</div>
          {/* Stepper */}
          <div className="flex items-center gap-0 mb-8 mt-4">
            {channel.steps.map((step, idx) => (
              <React.Fragment key={step.title}>
                <div className="flex flex-col items-center min-w-[180px]">
                  <div className="flex items-center justify-center w-7 h-7 rounded-full bg-blue-600 text-white font-bold mb-1">{idx + 1}</div>
                  <div className="text-sm font-medium text-black text-center truncate max-w-[160px]">{step.title}</div>
                  <div className="text-xs text-gray-500 text-center mt-0.5 truncate max-w-[160px]">{step.desc}</div>
                </div>
                {idx < channel.steps.length - 1 && (
                  <div className="h-1 w-12 bg-blue-200 mx-2 rounded" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      );
    }
    return null;
  }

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
          {isEditingName ? (
            <Input
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              onBlur={handleNameSave}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleNameSave();
                if (e.key === 'Escape') {
                  setIsEditingName(false);
                  setDraftName(inbox.name);
                }
              }}
              className="text-4xl font-bold h-auto py-1 px-2"
              autoFocus
              onFocus={(e) => e.target.select()}
            />
          ) : (
            <h1 className="text-4xl font-bold text-black flex items-center">
              {inbox.name}
              <button className="ml-2 p-1 rounded hover:bg-gray-100" aria-label="Edit name" onClick={() => setIsEditingName(true)}>
                <Pencil className="w-5 h-5 text-gray-500" />
              </button>
            </h1>
          )}
          <div className="flex-1" />
          <Button
            variant="outline"
            className="border-blue-600 text-blue-600 hover:text-blue-700 hover:bg-blue-50 font-medium px-4 py-2 text-base rounded flex items-center gap-2"
            onClick={handleGoToInbox}
            disabled={!isUserMember}
            title={!isUserMember ? "You are not a member of this inbox" : "Go to inbox"}
          >
            Go to inbox
            <ExternalLink className="w-4 h-4 ml-1" />
          </Button>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                className="ml-2 px-2 py-2 text-black"
                style={{ minWidth: 40, minHeight: 40 }}
              >
                <MoreVertical className="w-6 h-6" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-48 p-1">
              <Button variant="ghost" className="w-full justify-start" onClick={() => setIsEditingName(true)}>Edit name</Button>
              <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-600 hover:bg-red-50" onClick={() => setIsDeleteModalOpen(true)}>Delete inbox</Button>
            </PopoverContent>
          </Popover>
        </div>
      </div>
      
      <Tabs defaultValue="general" className="w-full flex flex-col flex-1 min-h-0">
        <div className="px-8 border-b border-gray-200">
          <TabsList className="flex items-end bg-transparent p-0 mb-0 border-0 rounded-none justify-start">
            <TabsTrigger
              value="general"
              className="text-base font-medium px-0 py-3 mr-8 border-b-2 bg-transparent rounded-none data-[state=active]:border-[#316be8] data-[state=active]:text-black data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500"
            >
              General
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="text-base font-medium px-0 py-3 mr-8 border-b-2 bg-transparent rounded-none data-[state=active]:border-[#316be8] data-[state=active]:text-black data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500"
            >
              Settings
            </TabsTrigger>
            <TabsTrigger
              value="channels"
              className="text-base font-medium px-0 py-3 border-b-2 bg-transparent rounded-none data-[state=active]:border-[#316be8] data-[state=active]:text-black data-[state=inactive]:border-transparent data-[state=inactive]:text-gray-500"
            >
              Channels
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="general" className="flex-1 min-h-0 overflow-y-auto w-full px-8 pt-6">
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
                className="border border-gray-300 text-[#2563eb] font-medium px-4 py-2 text-base rounded"
                type="button"
              >
                Add number
              </Button>
            </div>
            <div className="border rounded-md overflow-hidden mb-2">
              {inbox.channels && inbox.channels.length > 0 ? (
                <table className="w-full text-base">
                  <thead className="sticky top-0 z-10 bg-white">
                    <tr className="border-b border-gray-200">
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
          <div>
            <div className="text-lg font-semibold mb-1">Inbox team</div>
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
              {/* Pills filter */}
              <div className="flex items-center gap-2">
                {TEAM_FILTERS.map((f) => {
                  const selected = roleFilter === f.value;
                  return (
                    <button
                      key={f.value}
                      type="button"
                      className={`px-5 py-1.5 rounded-full text-base font-medium transition-colors
                        ${selected
                          ? "bg-[#2563eb] text-white"
                          : "bg-[#d3e3f7] text-black hover:bg-[#c3d6f2]"
                        }`}
                      style={{
                        fontWeight: 500,
                        minWidth: 0,
                        border: "none",
                        outline: "none",
                      }}
                      onClick={() => setRoleFilter(selected ? "all" : (f.value as any))}
                      tabIndex={0}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
              {/* Divider and seat count */}
              <div className="h-6 w-px bg-gray-200 mx-2" />
              <span className="flex items-center gap-1 text-gray-600 text-base">
                <Users className="w-4 h-4" />
                {seatsUsed} seats used
              </span>
            </div>
            <div className="border rounded-md overflow-hidden">
              <table className="w-full text-base">
                <thead className="sticky top-0 z-10 bg-white">
                  <tr className="border-b border-gray-200">
                    <th className="text-left font-medium px-6 py-3 w-1/2 cursor-pointer select-none" onClick={() => setNameSort((s) => (s === "asc" ? "desc" : "asc"))}>
                      <button
                        className="flex items-center gap-1 font-medium bg-transparent border-0 p-0 m-0"
                        type="button"
                        tabIndex={0}
                      >
                        {nameSort === "asc" ? (
                          <ArrowUp className="w-4 h-4 text-gray-500" />
                        ) : (
                          <ArrowDown className="w-4 h-4 text-gray-500" />
                        )}
                        Name
                      </button>
                    </th>
                    <th className="text-right font-medium px-6 py-3 w-1/4">Agent</th>
                    <th className="text-right font-medium px-6 py-3 w-1/4">Supervisor</th>
                  </tr>
                </thead>
                <tbody>
                  {pagedUsers.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="text-center py-8 text-gray-400">
                        No users found.
                      </td>
                    </tr>
                  ) : (
                    pagedUsers.map((user) => (
                      <tr key={user.id} className="border-b last:border-b-0 border-gray-100">
                        <td className="px-6 py-3 flex items-center gap-3">
                          <Avatar className="w-9 h-9">
                            {user.avatar ? (
                              <AvatarImage src={user.avatar} alt={user.name} />
                            ) : (
                              <AvatarFallback>
                                {getInitials(user.name)}
                              </AvatarFallback>
                            )}
                          </Avatar>
                          <div>
                            <div className="font-semibold text-black">{user.name}</div>
                            <div className="text-xs text-gray-500">{user.email}</div>
                          </div>
                        </td>
                        <td className="px-6 py-3 text-right">
                          <input
                            type="checkbox"
                            checked={!!user.agent}
                            onChange={e => handleRoleChange(user.id, "agent", e.target.checked)}
                            className="w-5 h-5 accent-blue-600 cursor-pointer"
                          />
                        </td>
                        <td className="px-6 py-3 text-right">
                          <input
                            type="checkbox"
                            checked={!!user.supervisor}
                            onChange={e => handleRoleChange(user.id, "supervisor", e.target.checked)}
                            className="w-5 h-5 accent-blue-600 cursor-pointer"
                          />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
              {/* Pagination */}
              <div className="bg-white border-t border-gray-200 z-10 flex items-center justify-between mt-2 flex-wrap gap-2 px-1 py-3" style={{ minHeight: 56 }}>
                <div>
                  <select
                    className="border border-gray-300 rounded px-2 py-1 text-base bg-white text-gray-900"
                    value={pageSize}
                    onChange={e => {
                      setPageSize(Number(e.target.value));
                      setPage(1);
                    }}
                  >
                    {[10, 25, 50, 100].map(n => (
                      <option key={n} value={n}>{`Show ${n}`}</option>
                    ))}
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
                    <ChevronLeft className="w-4 h-4" />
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
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
        {/* Settings Tab */}
        <TabsContent value="settings" className="pt-0 flex-1 min-h-0">
          <InboxSettingsTab inbox={inbox} setInboxes={setInboxes} chatAssistants={chatAssistants} />
        </TabsContent>
        {/* Channels Tab */}
        <TabsContent value="channels" className="pt-0 flex-1 min-h-0">
          <div className="flex w-full h-full min-h-[400px]">
            {/* Sidebar */}
            <div className="w-56 min-w-[180px] max-w-[220px] border-r border-gray-200 pt-8 pr-0">
              <nav className="flex flex-col gap-0">
                {CHANNELS.map((ch) => (
                  <button
                    key={ch.key}
                    className={`w-full text-left px-6 py-2 rounded-none font-medium text-base transition
                      ${selectedChannel === ch.key
                        ? "bg-blue-600 text-white"
                        : "bg-transparent text-black hover:bg-gray-100"
                      }`}
                    style={{
                      minHeight: 44,
                      fontWeight: 500,
                      outline: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                    onClick={() => setSelectedChannel(ch.key)}
                    type="button"
                  >
                    {ch.label}
                  </button>
                ))}
              </nav>
            </div>
            {/* Content */}
            <div className="flex-1 min-w-0 px-10 py-8">
              {renderChannelContent()}
            </div>
          </div>
        </TabsContent>
      </Tabs>
      <AlertDialog open={isDeleteModalOpen} onOpenChange={setIsDeleteModalOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to delete this inbox?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the "{inbox.name}" inbox and all of its data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}