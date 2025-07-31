import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Download,
  Filter,
  Plus,
  Info,
  RefreshCw,
  Phone,
  Video,
  Monitor,
  Users as UsersIcon,
  Trash2,
  MoreVertical,
  SlidersHorizontal,
  ArrowUp,
  ArrowDown,
  Minus,
} from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { SquareCheckbox } from "@/components/SquareCheckbox";

const STATUS_COLORS: Record<string, string> = {
  "Active": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "Inactive": "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
  "Invite sent": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  "No products": "bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200",
};

const STATUS_ICONS: Record<string, React.ReactNode> = {
  "Invite sent": <RefreshCw className="inline w-4 h-4 ml-1 text-blue-400" />,
};

// Custom capability icon wrappers to match screenshot style
function CapabilityIcon({ type }: { type: "phone" | "video" | "monitor" }) {
  let bg = "";
  let icon = null;
  if (type === "phone") {
    bg = "bg-[#19a463]";
    icon = <Phone className="w-5 h-5" />;
  } else if (type === "video") {
    bg = "bg-[#f7931d]";
    icon = <Video className="w-5 h-5" />;
  } else if (type === "monitor") {
    bg = "bg-[#38649a]";
    icon = <Monitor className="w-5 h-5" />;
  }
  return (
    <span
      className={`inline-flex items-center justify-center rounded-md ${bg}`}
      style={{
        width: 20,
        height: 20,
        minWidth: 20,
        minHeight: 20,
        marginRight: 2,
      }}
    >
      {icon}
    </span>
  );
}

const CAPABILITY_ICONS: Record<string, React.ReactNode> = {
  phone: <CapabilityIcon type="phone" />,
  video: <CapabilityIcon type="video" />,
  monitor: <CapabilityIcon type="monitor" />,
};

const PAGE_SIZE_OPTIONS = [25, 50, 100];

const MORE_MENU_ITEMS = [
  "Change settings",
  "Add products",
  "Remove products",
  "Remove from user groups",
  "Change role",
  "Resend invitation",
  "Reassign meetings",
  "Suspend",
];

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

type SortDirection = "asc" | "desc";
type ColumnKey = "name" | "email" | "status" | "role" | "userGroups" | "capabilities" | "extension";

const DEFAULT_VISIBLE: Record<ColumnKey, boolean> = {
  name: true,
  email: true,
  status: true,
  role: true,
  userGroups: true,
  capabilities: true,
  extension: true,
};

const DEFAULT_ORDER: ColumnKey[] = [
  "name",
  "email",
  "status",
  "role",
  "userGroups",
  "capabilities",
  "extension",
];

type UserTableProps = {
  users: User[];
  sideNavExpanded?: boolean;
  onOpenTablePanel?: (props: {
    visible: Record<ColumnKey, boolean>;
    onToggle: (key: ColumnKey) => void;
    onReset: () => void;
    density: "comfortable" | "compact";
    onDensityChange: (d: "comfortable" | "compact") => void;
    columnOrder: ColumnKey[];
    onColumnOrderChange: (order: ColumnKey[]) => void;
  }) => void;
};

const FILTER_OPTIONS = [
  { label: "Products", value: "products" },
  { label: "Role", value: "role" },
  { label: "Status", value: "status" },
  { label: "User group", value: "userGroup" },
];

function UserTable({ users, sideNavExpanded = true, onOpenTablePanel }: UserTableProps) {
  // For demo, just render a simple table with the new small capability icons
  return (
    <div className="p-6">
      <div className="rounded-lg border overflow-hidden bg-white dark:bg-[#23272c] w-full" style={{ minWidth: 400, maxWidth: 1200 }}>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left px-4 py-3 font-bold text-gray-900 bg-white">Name</th>
              <th className="text-left px-4 py-3 font-bold text-gray-900 bg-white">Email</th>
              <th className="text-left px-4 py-3 font-bold text-gray-900 bg-white">Status</th>
              <th className="text-left px-4 py-3 font-bold text-gray-900 bg-white">Role</th>
              <th className="text-left px-4 py-3 font-bold text-gray-900 bg-white">User Groups</th>
              <th className="text-left px-4 py-3 font-bold text-gray-900 bg-white">Capabilities</th>
              <th className="text-left px-4 py-3 font-bold text-gray-900 bg-white">Extension</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, idx) => (
              <tr
                key={user.id}
                className={
                  idx % 2 === 0
                    ? "bg-gray-50 border-b border-gray-200"
                    : "border-b border-gray-100"
                }
              >
                {/* Name */}
                <td className="px-4 py-3 align-top">
                  <div className="flex items-center gap-2">
                    <Avatar className="w-7 h-7">
                      {user.avatar ? (
                        <AvatarImage src={user.avatar} alt={user.name} />
                      ) : (
                        <AvatarFallback>
                          <UsersIcon className="w-4 h-4 text-gray-400" />
                        </AvatarFallback>
                      )}
                    </Avatar>
                    <span className="font-medium text-base text-black">{user.name}</span>
                  </div>
                </td>
                {/* Email */}
                <td className="px-4 py-3 align-top">
                  <span className="text-sm text-gray-900">{user.email}</span>
                </td>
                {/* Status */}
                <td className="px-4 py-3 align-top">
                  <span className={`inline-block px-2 py-1 rounded ${STATUS_COLORS[user.status] || ""} text-xs font-semibold`}>
                    {user.status}
                    {STATUS_ICONS[user.status] && <span className="ml-1">{STATUS_ICONS[user.status]}</span>}
                  </span>
                </td>
                {/* Role */}
                <td className="px-4 py-3 align-top">
                  <span className="text-sm text-gray-900">{user.role}</span>
                </td>
                {/* User Groups */}
                <td className="px-4 py-3 align-top">
                  {user.userGroups && user.userGroups.length > 0
                    ? user.userGroups.map((g) => (
                        <Badge key={g} className="mr-1">{g}</Badge>
                      ))
                    : "-"}
                </td>
                {/* Capabilities */}
                <td className="px-4 py-3 align-top">
                  <div className="flex gap-1">
                    {user.capabilities && user.capabilities.length > 0
                      ? user.capabilities.map((c) => (
                          <span key={c}>{CAPABILITY_ICONS[c]}</span>
                        ))
                      : "-"}
                  </div>
                </td>
                {/* Extension */}
                <td className="px-4 py-3 align-top">
                  <span className="text-sm text-gray-900">{user.extension || "-"}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export { UserTable };
export default UserTable;