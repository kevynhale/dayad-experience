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
  ChevronDown,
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
import { UserType } from "@/pages/Users";

// Move PAGE_SIZE_OPTIONS to the top before any usage
const PAGE_SIZE_OPTIONS = [25, 50, 100];

const STATUS_STYLES: Record<string, { bg: string }> = {
  "Active": { bg: "#eaf4ef" },
  "Inactive": { bg: "#f5f6f7" },
  "Invite sent": { bg: "#fff9e3" },
  "No products": { bg: "#fbeaec" },
};

const STATUS_LABELS = ["Active", "Inactive", "Invite sent", "No products"];

function CapabilityIcon({ type }: { type: "phone" | "video" | "monitor" }) {
  let bg = "";
  let icon = null;
  if (type === "phone") {
    bg = "bg-[#19a463]";
    icon = <Phone className="w-5 h-5 text-white" />;
  } else if (type === "video") {
    bg = "bg-[#f7931d]";
    icon = <Video className="w-5 h-5 text-white" />;
  } else if (type === "monitor") {
    bg = "bg-[#38649a]";
    icon = <Monitor className="w-5 h-5 text-white" />;
  }
  return (
    <span
      className={`inline-flex items-center justify-center rounded-md ${bg}`}
      style={{
        width: 32,
        height: 32,
        minWidth: 32,
        minHeight: 32,
        marginRight: 4,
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

type UserTableProps = {
  users: UserType[];
  sideNavExpanded?: boolean;
  onOpenTablePanel?: (props: any) => void;
  roles: { name: string }[];
  setUsers: React.Dispatch<React.SetStateAction<UserType[]>>;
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

const FILTER_OPTIONS = [
  { label: "Products", value: "products" },
  { label: "Role", value: "role" },
  { label: "Status", value: "status" },
  { label: "User group", value: "userGroup" },
];

function UserTable({
  users: usersProp,
  sideNavExpanded = true,
  onOpenTablePanel,
  roles,
  setUsers,
}: UserTableProps) {
  // Default users to empty array if undefined
  const users = usersProp ?? [];

  const [selected, setSelected] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
  const [nameSort, setNameSort] = useState<SortDirection>("asc");
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [moreOpen, setMoreOpen] = useState(false);

  // ... (rest of the code remains unchanged)
  // (No other changes needed)
}

export { UserTable };