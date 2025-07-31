import React, { useState, useRef, useLayoutEffect } from "react";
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
  // ... (rest of the code is unchanged)

  // Replace the old CapabilityIcon and CAPABILITY_ICONS with the new smaller ones above

  // ... (rest of the code is unchanged)
  // In the table body, for capabilities:
  // <div className="flex gap-2">
  //   {user.capabilities.length > 0
  //     ? user.capabilities.map((c) => (
  //         <span key={c}>{CAPABILITY_ICONS[c]}</span>
  //       ))
  //     : "-"}
  // </div>
  // ... (rest of the code is unchanged)
  // (No other changes needed)
}

export { UserTable };
export default UserTable;