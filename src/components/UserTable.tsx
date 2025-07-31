import React from "react";
import { DataTable } from "@/components/DataTable";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Plus, RefreshCw, Phone, Video, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";

const STATUS_COLORS: Record<string, string> = {
  "Active": "bg-green-100 text-green-800",
  "Inactive": "bg-gray-100 text-gray-700",
  "Invite sent": "bg-yellow-100 text-yellow-800",
  "No products": "bg-rose-100 text-rose-800",
};

const STATUS_ICONS: Record<string, React.ReactNode> = {
  "Invite sent": <RefreshCw className="inline w-4 h-4 ml-1 text-blue-400" />,
};

const CAPABILITY_ICONS: Record<string, React.ReactNode> = {
  phone: <Phone className="w-5 h-5 text-green-500 bg-green-100 rounded p-0.5" />,
  video: <Video className="w-5 h-5 text-orange-500 bg-orange-100 rounded p-0.5" />,
  monitor: <Monitor className="w-5 h-5 text-blue-700 bg-blue-100 rounded p-0.5" />,
};

type User = {
  id: number;
  name: string;
  email: string;
  status: string;
  role: string;
  userGroups: string[];
  capabilities: string[];
  extension: string;
  avatar: string;
};

type UserTableProps = {
  users: User[];
  sideNavExpanded?: boolean;
};

export function UserTable({ users }: UserTableProps) {
  return (
    <DataTable<User>
      title="Users"
      data={users}
      columns={[
        {
          key: "name",
          label: "Name",
          locked: true,
          minWidth: 180,
          render: (user) => (
            <div className="flex items-center gap-3">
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
              <span className="font-medium">{user.name}</span>
            </div>
          ),
        },
        {
          key: "email",
          label: "Email",
          minWidth: 200,
        },
        {
          key: "status",
          label: "Status",
          minWidth: 120,
          render: (user) => (
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold ${STATUS_COLORS[user.status] || "bg-gray-100 text-gray-700"}`}
            >
              {user.status}
              {STATUS_ICONS[user.status] || null}
            </span>
          ),
        },
        {
          key: "role",
          label: "Role",
          minWidth: 180,
        },
        {
          key: "userGroups",
          label: "User groups",
          minWidth: 160,
          render: (user) =>
            user.userGroups.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {user.userGroups.map((g) => (
                  <Badge key={g} variant="secondary" className="bg-gray-100 text-gray-700 font-normal">
                    {g}
                  </Badge>
                ))}
              </div>
            ) : (
              "-"
            ),
        },
        {
          key: "capabilities",
          label: "Capabilities",
          minWidth: 160,
          render: (user) => (
            <div className="flex gap-2">
              {user.capabilities.length > 0
                ? user.capabilities.map((c) => (
                    <span key={c}>{CAPABILITY_ICONS[c]}</span>
                  ))
                : "-"}
            </div>
          ),
        },
        {
          key: "extension",
          label: "Primary extension",
          minWidth: 120,
          render: (user) => user.extension || "-",
        },
      ]}
      actions={
        <Button className="bg-black text-white hover:bg-gray-900 flex items-center gap-2 px-4 py-2 rounded" size="sm">
          <Plus className="w-5 h-5 mr-1" />
          Add user
        </Button>
      }
    />
  );
}