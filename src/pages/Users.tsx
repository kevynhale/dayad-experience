import React from "react";
import { DataTable, DataTableColumn } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Plus, Phone, Video, Monitor } from "lucide-react";

const USERS = [
  {
    id: 1,
    name: "Aaron Jones",
    email: "aaron.jones@logmein.com",
    status: "Inactive",
    role: "[Migrated] - Contact Center Access",
    userGroups: [],
    capabilities: [],
    extension: "0397",
    avatar: "",
  },
  {
    id: 2,
    name: "Adam Batchelder",
    email: "adam.batchelder@goto.com",
    status: "Active",
    role: "Super admin",
    userGroups: [],
    capabilities: [],
    extension: "",
    avatar: "",
  },
  {
    id: 3,
    name: "Adam Sisouphanh",
    email: "adam.sisouphanh@goto.com",
    status: "Inactive",
    role: "[Migrated] - Contact Center Access",
    userGroups: [],
    capabilities: [],
    extension: "",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 4,
    name: "Admin User",
    email: "g2c-boss-child-2@jedix.com",
    status: "Inactive",
    role: "Super admin",
    userGroups: [],
    capabilities: [],
    extension: "0404",
    avatar: "",
  },
  {
    id: 5,
    name: "Agent 10",
    email: "agentten@mailinator.com",
    status: "Invite sent",
    role: "Member",
    userGroups: [],
    capabilities: ["phone", "video", "monitor"],
    extension: "3010",
    avatar: "",
  },
  {
    id: 6,
    name: "Agent 9",
    email: "agentnine@mailinator.com",
    status: "Invite sent",
    role: "Member",
    userGroups: ["Support"],
    capabilities: ["phone", "video", "monitor"],
    extension: "3009",
    avatar: "",
  },
  {
    id: 7,
    name: "Agent Five",
    email: "agentfive@mailinator.com",
    status: "No products",
    role: "Member",
    userGroups: [],
    capabilities: [],
    extension: "",
    avatar: "",
  },
  {
    id: 8,
    name: "Agent Four",
    email: "agentfour@mailinator.net",
    status: "No products",
    role: "Member",
    userGroups: ["Admin Support"],
    capabilities: [],
    extension: "",
    avatar: "",
  },
  {
    id: 9,
    name: "Agent Two",
    email: "agenttwo@mailinator.net",
    status: "Invite sent",
    role: "Member",
    userGroups: ["Support"],
    capabilities: ["phone"],
    extension: "3002",
    avatar: "",
  },
  {
    id: 10,
    name: "Agent Three",
    email: "agentthree@mailinator.com",
    status: "No products",
    role: "Member",
    userGroups: ["Sales Support"],
    capabilities: [],
    extension: "",
    avatar: "",
  },
  {
    id: 11,
    name: "Agent 7",
    email: "agentseven@mailinator.com",
    status: "Invite sent",
    role: "Member",
    userGroups: [],
    capabilities: ["phone"],
    extension: "3007",
    avatar: "",
  },
  {
    id: 12,
    name: "Agent 11",
    email: "agenteleven@mailinator.com",
    status: "Invite sent",
    role: "[Migrated] - Supervisors",
    userGroups: ["Administrators"],
    capabilities: ["phone", "video", "monitor"],
    extension: "0234",
    avatar: "",
  },
];

const columns: DataTableColumn<typeof USERS[0]>[] = [
  {
    key: "name",
    label: "Name",
    locked: true,
    sortable: true,
    minWidth: 180,
    render: (user) => (
      <div className="flex items-center gap-2">
        <Avatar className="w-8 h-8">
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
        <span className="font-medium text-gray-900">{user.name}</span>
      </div>
    ),
  },
  {
    key: "email",
    label: "Email",
    minWidth: 200,
    render: (user) => <span className="text-gray-700">{user.email}</span>,
  },
  {
    key: "status",
    label: "Status",
    minWidth: 120,
    render: (user) => {
      let badgeClass = "bg-gray-100 text-gray-600 border-gray-200";
      if (user.status === "Active") badgeClass = "bg-green-100 text-green-800 border-green-200";
      else if (user.status === "Invite sent") badgeClass = "bg-yellow-100 text-yellow-800 border-yellow-200";
      return (
        <Badge variant="outline" className={badgeClass}>
          {user.status}
        </Badge>
      );
    },
  },
  {
    key: "role",
    label: "Role",
    minWidth: 180,
    render: (user) => <span className="text-gray-700">{user.role}</span>,
  },
  {
    key: "userGroups",
    label: "User groups",
    minWidth: 160,
    render: (user) =>
      user.userGroups && user.userGroups.length > 0 ? (
        <div className="flex flex-wrap gap-1">
          {user.userGroups.map((g: string) => (
            <Badge
              key={g}
              variant="secondary"
              className="bg-blue-100 text-blue-800 border-blue-200"
            >
              {g}
            </Badge>
          ))}
        </div>
      ) : (
        <span className="text-gray-400">—</span>
      ),
  },
  {
    key: "capabilities",
    label: "Capabilities",
    minWidth: 160,
    render: (user) =>
      user.capabilities && user.capabilities.length > 0 ? (
        <div className="flex gap-1">
          {user.capabilities.includes("phone") && (
            <Phone className="w-4 h-4 text-blue-500" />
          )}
          {user.capabilities.includes("video") && (
            <Video className="w-4 h-4 text-purple-500" />
          )}
          {user.capabilities.includes("monitor") && (
            <Monitor className="w-4 h-4 text-green-500" />
          )}
        </div>
      ) : (
        <span className="text-gray-400">—</span>
      ),
  },
  {
    key: "extension",
    label: "Primary extension",
    minWidth: 120,
    render: (user) =>
      user.extension ? (
        <span className="text-gray-700">{user.extension}</span>
      ) : (
        <span className="text-gray-400">—</span>
      ),
  },
];

const DEFAULT_VISIBLE = {
  name: true,
  email: true,
  status: true,
  role: true,
  userGroups: true,
  capabilities: true,
  extension: true,
};

const DEFAULT_ORDER = [
  "name",
  "email",
  "status",
  "role",
  "userGroups",
  "capabilities",
  "extension",
];

export default function Users() {
  return (
    <DataTable
      data={USERS}
      columns={columns}
      defaultVisible={DEFAULT_VISIBLE}
      defaultOrder={DEFAULT_ORDER}
      getRowId={(row) => row.id}
      initialSortKey="name"
      initialSortDirection="asc"
      title={<h1 className="text-2xl font-bold text-black">Users</h1>}
      actions={
        <Button variant="default" className="flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Add user
        </Button>
      }
    />
  );
}