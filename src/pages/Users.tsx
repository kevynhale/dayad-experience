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
import { ColumnSettingsPanel } from "@/components/ColumnSettingsPanel";
import { ExportUsersModal } from "@/components/ExportUsersModal";

// --- Type definitions ---
type UsersProps = {
  sideNavExpanded: boolean;
};

type ColumnKey = "name" | "email" | "status" | "role" | "userGroups" | "capabilities" | "extension";
type SortDirection = "asc" | "desc";

// --- Constants ---
const PAGE_SIZE_OPTIONS = [25, 50, 100];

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

// --- Mock user data ---
const users = [
  {
    id: 1,
    name: "Alice Smith",
    email: "alice@example.com",
    status: "Active",
    role: "Admin",
    userGroups: "Group A",
    capabilities: "Voice, Video",
    extension: "1001",
  },
  {
    id: 2,
    name: "Bob Johnson",
    email: "bob@example.com",
    status: "Inactive",
    role: "User",
    userGroups: "Group B",
    capabilities: "Voice",
    extension: "1002",
  },
];

export default function Users({ sideNavExpanded }: UsersProps) {
  const [selected, setSelected] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
  const [nameSort, setNameSort] = useState<SortDirection>("asc");
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [moreOpen, setMoreOpen] = useState(false);

  const [panelOpen, setPanelOpen] = useState(false);

  const [visible, setVisible] = useState<Record<ColumnKey, boolean>>(DEFAULT_VISIBLE);
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [columnOrder, setColumnOrder] = useState<ColumnKey[]>(DEFAULT_ORDER);

  const [exportModalOpen, setExportModalOpen] = useState(false);

  useLayoutEffect(() => {
    if (headerRef.current) {
      setHeaderHeight(headerRef.current.offsetHeight);
    }
  }, [search, rowsPerPage, selected.length]);

  // Minimal table rendering for demonstration
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Users</h1>
      <table className="min-w-full border">
        <thead>
          <tr>
            {columnOrder.filter(col => visible[col]).map(col => (
              <th key={col} className="border px-4 py-2 text-left capitalize">{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              {columnOrder.filter(col => visible[col]).map(col => (
                <td key={col} className="border px-4 py-2">{(user as any)[col]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}