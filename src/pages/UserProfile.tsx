import React, { useState, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Info, Folder, Laptop2, ChevronLeft, ChevronRight, ChevronLeft as ArrowLeft, ChevronRight as ArrowRight, Pencil, MoreVertical, Users, Plus, ChevronDown, ChevronUp, Server, Folder as FolderIcon, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAccount } from "@/context/AccountContext";
import { INITIAL_USER_GROUPS } from "@/components/UserGroupsTable";

const STATUS_STYLES: Record<string, { bg: string }> = {
  "Active": { bg: "#eaf4ef" },
  "Inactive": { bg: "#f5f6f7" },
  "Invite sent": { bg: "#fff9e3" },
  "No products": { bg: "#fbeaec" },
};

function ScreenshotMenu({ open, anchorEl, onClose }: { open: boolean; anchorEl: HTMLElement | null; onClose: () => void }) {
  if (!open || !anchorEl) return null;
  const rect = anchorEl.getBoundingClientRect();
  const style: React.CSSProperties = {
    position: "fixed",
    top: rect.bottom + 6,
    left: rect.right - 210,
    minWidth: 210,
    zIndex: 100,
    background: "#fff",
    borderRadius: 12,
    boxShadow: "0 4px 24px 0 rgba(60,60,60,0.10), 0 1.5px 4px 0 rgba(60,60,60,0.08)",
    border: "1px solid #ececec",
    padding: 0,
    fontSize: 16,
    color: "#222",
    overflow: "hidden",
  };
  return (
    <div style={style} tabIndex={-1}>
      <button className="w-full text-left px-4 py-3 hover:bg-gray-50 focus:bg-gray-50" style={{ fontWeight: 500, fontSize: 15, color: "#222", outline: "none", border: "none", background: "none", cursor: "pointer" }} onClick={onClose} type="button">
        Edit details
      </button>
      <button className="w-full text-left px-4 py-3 hover:bg-gray-50 focus:bg-gray-50" style={{ fontWeight: 500, fontSize: 15, color: "#222", outline: "none", border: "none", background: "none", cursor: "pointer" }} onClick={onClose} type="button">
        Edit custom fields
      </button>
      <div className="w-full h-px bg-gray-200" />
      <button className="w-full text-left px-4 py-3" style={{ fontWeight: 500, fontSize: 15, color: "#bdbdbd", background: "none", border: "none", cursor: "not-allowed" }} disabled type="button">
        Assign device
      </button>
      <button className="w-full text-left px-4 py-3 hover:bg-gray-50 focus:bg-gray-50" style={{ fontWeight: 500, fontSize: 15, color: "#e53935", outline: "none", border: "none", background: "none", cursor: "pointer" }} onClick={onClose} type="button">
        Delete
      </button>
    </div>
  );
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// Modal for adding user to a group
function AddUserToGroupModal({
  open,
  onOpenChange,
  groups,
  userId,
  onAdd,
  userGroupIds,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  groups: typeof INITIAL_USER_GROUPS;
  userId: number;
  onAdd: (groupId: number) => void;
  userGroupIds: number[];
}) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number | null>(null);

  // Filter out groups the user is already a member of
  const availableGroups = groups.filter(
    (g) => !userGroupIds.includes(g.id) && g.name.toLowerCase().includes(search.toLowerCase())
  );

  React.useEffect(() => {
    if (!open) {
      setSearch("");
      setSelected(null);
    }
  }, [open]);

  if (!open) return null;
  return (
    <div>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50"
        style={{
          background: "rgba(60, 60, 60, 0.32)",
        }}
        onClick={() => onOpenChange(false)}
      />
      {/* Modal */}
      <div
        className="fixed z-50 left-1/2 top-1/2 bg-white rounded-lg shadow-xl border border-gray-200"
        style={{
          minWidth: 400,
          maxWidth: "90vw",
          width: 420,
          transform: "translate(-50%, -50%)",
        }}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between px-6 pt-5 pb-2">
          <h2 className="text-xl font-semibold">Add to a group</h2>
          <button
            className="p-1 rounded hover:bg-gray-100"
            aria-label="Close"
            onClick={() => onOpenChange(false)}
            type="button"
          >
            <ChevronDown className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="px-6 pb-2">
          <div className="relative mb-4">
            <input
              className="w-full border border-gray-300 rounded pl-10 pr-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="Search groups"
              value={search}
              onChange={e => setSearch(e.target.value)}
              autoFocus
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          </div>
          <div className="max-h-60 overflow-y-auto">
            {availableGroups.length === 0 ? (
              <div className="text-gray-400 text-center py-8">No groups found.</div>
            ) : (
              <ul>
                {availableGroups.map(group => (
                  <li
                    key={group.id}
                    className={`flex items-center gap-3 px-3 py-2 rounded cursor-pointer hover:bg-gray-100 ${selected === group.id ? "bg-gray-100" : ""}`}
                    onClick={() => setSelected(group.id)}
                    tabIndex={0}
                    aria-selected={selected === group.id}
                  >
                    <span
                      className="inline-flex items-center justify-center rounded-full font-bold text-white"
                      style={{
                        width: 28,
                        height: 28,
                        background: group.color,
                        fontSize: 14,
                        fontFamily: "sans-serif",
                        userSelect: "none",
                        verticalAlign: "middle",
                      }}
                    >
                      {getInitials(group.name)}
                    </span>
                    <span className="font-medium text-black">{group.name}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="border-t border-gray-200 mt-4" />
        <div className="flex justify-end gap-2 px-6 py-4">
          <button
            type="button"
            className="px-4 py-2 rounded border border-gray-300 bg-white text-black font-medium hover:bg-gray-100"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </button>
          <button
            type="button"
            className={`px-4 py-2 rounded bg-black text-white font-medium ${selected ? "hover:bg-gray-900" : "opacity-50 cursor-not-allowed"}`}
            disabled={!selected}
            onClick={() => {
              if (selected) {
                onAdd(selected);
                onOpenChange(false);
              }
            }}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

function OverviewTab({
  user,
  userGroups,
  setUserGroups,
  allUsers,
  setAllUsers,
}: {
  user: any;
  userGroups: typeof INITIAL_USER_GROUPS;
  setUserGroups: React.Dispatch<React.SetStateAction<typeof INITIAL_USER_GROUPS>>;
  allUsers: any[];
  setAllUsers: React.Dispatch<React.SetStateAction<any[]>>;
}) {
  const [devicesOpen, setDevicesOpen] = useState(true);
  const [networkOpen, setNetworkOpen] = useState(true);
  const [groupsOpen, setGroupsOpen] = useState(true);
  const [billedOpen, setBilledOpen] = useState(true);
  const [groupTab, setGroupTab] = useState<"member" | "manager">("member");
  const [addGroupOpen, setAddGroupOpen] = useState(false);

  // Find groups where user is a member or manager
  const memberGroups = userGroups.filter(g => Array.isArray(g.members) && g.members.includes(user.id));
  const managerGroups = userGroups.filter(g => Array.isArray(g.managers) && g.managers.includes(user.id));
  const userGroupIds = userGroups.filter(g => Array.isArray(g.members) && g.members.includes(user.id)).map(g => g.id);

  // Add user to group and update model everywhere
  function handleAddUserToGroup(groupId: number) {
    setUserGroups(prev =>
      prev.map(g =>
        g.id === groupId
          ? { ...g, members: [...g.members, user.id] }
          : g
      )
    );
    setAllUsers(prev =>
      prev.map(u =>
        u.id === user.id
          ? {
              ...u,
              userGroups: [
                ...u.userGroups,
                userGroups.find(g => g.id === groupId)?.name || "",
              ].filter(Boolean),
            }
          : u
      )
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-6 items-start">
      {/* Add to group modal */}
      <AddUserToGroupModal
        open={addGroupOpen}
        onOpenChange={setAddGroupOpen}
        groups={userGroups}
        userId={user.id}
        onAdd={handleAddUserToGroup}
        userGroupIds={userGroupIds}
      />
      {/* Left column */}
      <div className="flex flex-col gap-6 min-w-[260px] max-w-[340px]">
        {/* Details card */}
        <div className="bg-white border border-gray-200 rounded-lg p-0 flex flex-col">
          <div className="flex items-center justify-between px-5 pt-5 pb-2">
            <span className="font-semibold text-lg">Details</span>
            <Button variant="outline" size="sm" className="text-blue-700 border-blue-200 hover:bg-blue-50 px-3 py-1.5 flex items-center gap-1">
              <Pencil className="w-4 h-4 mr-1" />
              Edit details
            </Button>
          </div>
          <div className="px-5 pb-5 pt-1 text-sm text-gray-900">
            <div className="mb-2">
              <div className="text-xs text-gray-500 font-medium mb-0.5">Name</div>
              <div>{user.name}</div>
            </div>
            <div className="mb-2">
              <div className="text-xs text-gray-500 font-medium mb-0.5">Email</div>
              <div>{user.email}</div>
            </div>
            <div className="mb-2">
              <div className="text-xs text-gray-500 font-medium mb-0.5">Role</div>
              <div>{user.role}</div>
            </div>
            <div className="mb-2">
              <div className="text-xs text-gray-500 font-medium mb-0.5">Preferred language</div>
              <div>English (US)</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 font-medium mb-0.5">Time zone</div>
              <div>(GMT-06:00) Mountain Time (US and Canada)</div>
            </div>
          </div>
        </div>
        {/* Custom fields card */}
        <div className="bg-white border border-gray-200 rounded-lg p-0 flex flex-col">
          <div className="flex items-center justify-between px-5 pt-5 pb-2">
            <span className="font-semibold text-lg">Custom fields</span>
            <Button variant="outline" size="sm" className="text-blue-700 border-blue-200 hover:bg-blue-50 px-3 py-1.5 flex items-center gap-1">
              <Pencil className="w-4 h-4 mr-1" />
              Edit custom fields
            </Button>
          </div>
          <div className="px-5 pb-5 pt-1 text-sm text-gray-900">
            <div className="mb-2">
              <div className="text-xs text-gray-500 font-medium mb-0.5">Location</div>
              <div>-</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 font-medium mb-0.5">Title</div>
              <div>-</div>
            </div>
          </div>
        </div>
      </div>
      {/* Right column */}
      <div className="flex flex-col gap-6">
        {/* Devices */}
        <div className="bg-white border border-gray-200 rounded-lg p-0">
          <div className="flex items-center justify-between px-6 pt-5 pb-2">
            <span className="font-semibold text-lg">Devices</span>
            <div className="flex items-center gap-2 ml-auto">
              <Button variant="outline" size="sm" className="border-gray-200 text-gray-700 hover:bg-gray-50 px-3 py-1.5 flex items-center gap-1" disabled>
                <Plus className="w-4 h-4 mr-1" />
                Assign device
              </Button>
              <button
                className="p-1 rounded hover:bg-gray-100"
                aria-label={devicesOpen ? "Collapse" : "Expand"}
                onClick={() => setDevicesOpen((v) => !v)}
                type="button"
                tabIndex={0}
                style={{ background: "none", border: "none" }}
              >
                {devicesOpen ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
              </button>
            </div>
          </div>
          {devicesOpen && (
            <div className="flex flex-col items-center justify-center py-10 px-6 text-gray-400">
              <Laptop2 className="w-10 h-10 mb-2" />
              <span className="text-base text-gray-500">Assigned devices will appear here.</span>
            </div>
          )}
        </div>
        {/* Network probes */}
        <div className="bg-white border border-gray-200 rounded-lg p-0">
          <div className="flex items-center justify-between px-6 pt-5 pb-2">
            <span className="font-semibold text-lg">Network probes</span>
            <button
              className="ml-2 p-1 rounded hover:bg-gray-100"
              aria-label={networkOpen ? "Collapse" : "Expand"}
              onClick={() => setNetworkOpen((v) => !v)}
              type="button"
              tabIndex={0}
              style={{ background: "none", border: "none" }}
            >
              {networkOpen ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
            </button>
          </div>
          {networkOpen && (
            <div className="flex flex-col px-6 pb-6">
              <div className="flex items-start bg-gray-50 border border-gray-200 rounded-lg p-4 mt-2">
                <Server className="w-5 h-5 text-gray-500 mr-3 mt-0.5" />
                <div className="text-sm text-gray-900">
                  The desktop version of the GoTo App provides powerful network testing capabilities that help troubleshoot complex network problems.{" "}
                  <a href="#" className="underline text-blue-700 hover:text-blue-900">Click for more info.</a>
                </div>
              </div>
            </div>
          )}
        </div>
        {/* User groups */}
        <div className="bg-white border border-gray-200 rounded-lg p-0">
          <div className="flex items-center justify-between px-6 pt-5 pb-2">
            <span className="font-semibold text-lg">User groups</span>
            <div className="flex items-center gap-2 ml-auto">
              <Button
                variant="outline"
                size="sm"
                className="border-blue-200 text-blue-700 hover:bg-blue-50 px-3 py-1.5 flex items-center gap-1"
                onClick={() => setAddGroupOpen(true)}
              >
                <Plus className="w-4 h-4 mr-1" />
                Add to a group
              </Button>
              <button
                className="p-1 rounded hover:bg-gray-100"
                aria-label={groupsOpen ? "Collapse" : "Expand"}
                onClick={() => setGroupsOpen((v) => !v)}
                type="button"
                tabIndex={0}
                style={{ background: "none", border: "none" }}
              >
                {groupsOpen ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
              </button>
            </div>
          </div>
          {groupsOpen && (
            <div className="px-6 pb-6 pt-2">
              <div className="flex items-center gap-6 border-b border-gray-200 mb-4">
                <button
                  className={`text-base font-medium pb-2 border-b-2 transition-colors ${
                    groupTab === "member"
                      ? "border-blue-700 text-blue-700"
                      : "border-transparent text-gray-500"
                  }`}
                  onClick={() => setGroupTab("member")}
                  type="button"
                >
                  Member
                </button>
                <button
                  className={`text-base font-medium pb-2 border-b-2 transition-colors ${
                    groupTab === "manager"
                      ? "border-blue-700 text-blue-700"
                      : "border-transparent text-gray-500"
                  }`}
                  onClick={() => setGroupTab("manager")}
                  type="button"
                >
                  Group manager
                </button>
              </div>
              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left font-medium py-2 px-0 bg-white text-black">Name</th>
                      <th className="text-left font-medium py-2 px-0 bg-white text-black">Members</th>
                      <th className="text-left font-medium py-2 px-0 bg-white text-black">Group managers</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(groupTab === "member" ? memberGroups : managerGroups).length === 0 ? (
                      <tr>
                        <td colSpan={3} className="text-center py-8 text-gray-400">
                          No user groups found.
                        </td>
                      </tr>
                    ) : (
                      (groupTab === "member" ? memberGroups : managerGroups).map(group => (
                        <tr key={group.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-2 px-0">
                            <span
                              className="inline-flex items-center justify-center rounded-full font-bold text-white mr-2"
                              style={{
                                width: 32,
                                height: 32,
                                background: group.color,
                                fontSize: 15,
                                fontFamily: "sans-serif",
                                userSelect: "none",
                                verticalAlign: "middle",
                              }}
                            >
                              {getInitials(group.name)}
                            </span>
                            <span className="font-medium text-black">{group.name}</span>
                          </td>
                          <td className="py-2 px-0 text-black">{Array.isArray(group.members) ? group.members.length : 0}</td>
                          <td className="py-2 px-0 text-black">{Array.isArray(group.managers) ? group.managers.length : 0}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
        {/* Billed resources */}
        <div className="bg-white border border-gray-200 rounded-lg p-0">
          <div className="flex items-center justify-between px-6 pt-5 pb-2">
            <span className="font-semibold text-lg">Billed resources</span>
            <button
              className="ml-2 p-1 rounded hover:bg-gray-100"
              aria-label={billedOpen ? "Collapse" : "Expand"}
              onClick={() => setBilledOpen((v) => !v)}
              type="button"
              tabIndex={0}
              style={{ background: "none", border: "none" }}
            >
              {billedOpen ? <ChevronUp className="w-5 h-5 text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-500" />}
            </button>
          </div>
          {billedOpen && (
            <div className="flex flex-col items-center justify-center py-10 px-6 text-gray-400">
              <FolderIcon className="w-10 h-10 mb-2" />
              <span className="text-base text-gray-500">Billing information will appear here.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function UserProfile() {
  const { id } = useParams<{ id: string }>();
  const userId = Number(id);

  // Use current account's users and groups from context
  const { data } = useAccount();
  const users = data.users;
  const groups = data.userGroups;

  // Local state for users and groups, so changes propagate everywhere
  const [allUsers, setAllUsers] = useState(users);
  const [userGroups, setUserGroups] = useState(groups);

  const user = allUsers.find((u) => u.id === userId);
  const navigate = useNavigate();

  const sortedUsers = [...allUsers].sort((a, b) => a.id - b.id);
  const idx = sortedUsers.findIndex(u => u.id === userId);
  const prevUser = idx > 0 ? sortedUsers[idx - 1] : null;
  const nextUser = idx < sortedUsers.length - 1 ? sortedUsers[idx + 1] : null;

  const [menuOpen, setMenuOpen] = useState(false);
  const moreBtnRef = useRef<HTMLButtonElement | null>(null);

  React.useEffect(() => {
    if (!menuOpen) return;
    function handle(e: MouseEvent) {
      if (
        moreBtnRef.current &&
        !moreBtnRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    }
    window.addEventListener("mousedown", handle);
    return () => window.removeEventListener("mousedown", handle);
  }, [menuOpen]);

  // If account changes, update users/groups state
  React.useEffect(() => {
    setAllUsers(users);
    setUserGroups(groups);
  }, [users, groups]);

  if (!user) {
    return (
      <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
        <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
          <Link to="/people" className="hover:underline text-gray-500">People</Link>
          <span>/</span>
          <Link to="/people/users" className="hover:underline text-blue-600">Users</Link>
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

  const statusStyle = STATUS_STYLES[user.status] || { bg: "#f5f6f7" };

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white">
      {/* Breadcrumb with arrows directly after */}
      <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
        <Link to="/people" className="hover:underline text-gray-500">People</Link>
        <span>/</span>
        <Link to="/people/users" className="hover:underline text-blue-600">Users</Link>
        <span>/</span>
        <span className="text-black">{user.name}</span>
        <span className="flex items-center gap-1 ml-2">
          <button
            className="p-1 rounded"
            disabled={!prevUser}
            aria-label="Previous user"
            onClick={() => prevUser && navigate(`/people/users/${prevUser.id}`)}
            style={{
              color: prevUser ? "#2563eb" : "#9ca3af",
              opacity: prevUser ? 1 : 0.5,
              cursor: prevUser ? "pointer" : "not-allowed",
              background: "transparent",
            }}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            className="p-1 rounded"
            disabled={!nextUser}
            aria-label="Next user"
            onClick={() => nextUser && navigate(`/people/users/${nextUser.id}`)}
            style={{
              color: nextUser ? "#2563eb" : "#9ca3af",
              opacity: nextUser ? 1 : 0.5,
              cursor: nextUser ? "pointer" : "not-allowed",
              background: "transparent",
            }}
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </span>
      </div>
      {/* Header */}
      <div className="flex items-center gap-6 px-8 pt-2 pb-4">
        <Avatar className="w-16 h-16" presence={user.presence}>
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
            <h1 className="text-3xl font-bold text-black flex items-center">
              {user.name}
              <span
                className="ml-3 font-medium text-xs"
                style={{
                  background: statusStyle.bg,
                  color: "#222",
                  padding: "2px 6px",
                  display: "inline-block",
                  minWidth: 0,
                  border: "none",
                  borderRadius: 6,
                  letterSpacing: 0,
                  lineHeight: "20px",
                  whiteSpace: "nowrap",
                  fontWeight: 500,
                }}
              >
                {user.status}
              </span>
            </h1>
          </div>
          <div className="text-base text-gray-500 flex items-center">
            {user.email}
            {user.role === "Super admin" && (
              <>
                <span className="mx-2 text-gray-300" style={{ fontSize: 18, lineHeight: 1 }}>·</span>
                <span className="text-gray-500">Super admin</span>
              </>
            )}
          </div>
        </div>
        <div className="flex-1" />
        <div className="relative">
          <button
            ref={moreBtnRef}
            className="ml-2 px-2 py-2"
            aria-label="More actions"
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            style={{ background: "none", border: "none", outline: "none", cursor: "pointer" }}
          >
            <MoreVertical className="w-6 h-6" style={{ color: "#2563eb" }} />
          </button>
          <ScreenshotMenu open={menuOpen} anchorEl={moreBtnRef.current} onClose={() => setMenuOpen(false)} />
        </div>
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
            <OverviewTab
              user={user}
              userGroups={userGroups}
              setUserGroups={setUserGroups}
              allUsers={allUsers}
              setAllUsers={setAllUsers}
            />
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