import React, { useState } from "react";
import { TablePageLayout } from "@/components/TablePageLayout";
import { DataTable, DataTableColumn } from "@/components/DataTable";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Users,
  Download,
  Trash2,
  MoreVertical,
  ChevronDown,
  ChevronRight,
  UserCog,
  SlidersHorizontal,
} from "lucide-react";

type Group = {
  id: string;
  name: string;
  members: number;
  managers: number;
  color: string;
  children?: Group[];
  parentId?: string;
};

const GROUPS: Group[] = [
  { id: "1", name: "Administrators", members: 28, managers: 0, color: "bg-pink-700" },
  { id: "2", name: "Contact Center Access", members: 23, managers: 1, color: "bg-teal-700" },
  { id: "3", name: "International Dialers", members: 2, managers: 0, color: "bg-yellow-800" },
  { id: "4", name: "Phone Support", members: 5, managers: 0, color: "bg-yellow-600" },
  { id: "5", name: "Supervisors", members: 13, managers: 0, color: "bg-emerald-800" },
  {
    id: "6",
    name: "Support",
    members: 10,
    managers: 1,
    color: "bg-indigo-600",
    children: [
      {
        id: "7",
        name: "Sales Support",
        members: 8,
        managers: 1,
        color: "bg-violet-600",
        children: [
          {
            id: "8",
            name: "Admin Support",
            members: 7,
            managers: 0,
            color: "bg-violet-400",
            parentId: "7",
          },
        ],
        parentId: "6",
      },
    ],
  },
  { id: "9", name: "Test", members: 1, managers: 0, color: "bg-yellow-900" },
];

function flattenGroups(
  groups: Group[],
  expanded: Set<string>,
  parentId: string | null = null,
  level = 0
): Array<Group & { level: number; hasChildren: boolean; isExpanded: boolean }> {
  let result: Array<Group & { level: number; hasChildren: boolean; isExpanded: boolean }> = [];
  for (const group of groups) {
    const hasChildren = !!group.children && group.children.length > 0;
    const isExpanded = expanded.has(group.id);
    result.push({ ...group, level, hasChildren, isExpanded });
    if (hasChildren && isExpanded) {
      result = result.concat(flattenGroups(group.children!, expanded, group.id, level + 1));
    }
  }
  return result;
}

function getInitialExpanded(groups: Group[]): Set<string> {
  // Expand top-level groups with children by default
  const expanded = new Set<string>();
  for (const group of groups) {
    if (group.children && group.children.length > 0) {
      expanded.add(group.id);
    }
  }
  return expanded;
}

const PAGE_SIZE_OPTIONS = [25, 50, 100];

type SortDirection = "asc" | "desc";

export default function UserGroups() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [hovered, setHovered] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Set<string>>(getInitialExpanded(GROUPS));
  const [sortKey, setSortKey] = useState<"name" | "members" | "managers">("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
  const [moreOpen, setMoreOpen] = useState(false);

  // Flattened, filtered groups for table display
  const filteredGroups = flattenGroups(
    GROUPS.filter(g => g.name.toLowerCase().includes(search.toLowerCase())),
    expanded
  );

  // Sorting
  const sortedGroups = [...filteredGroups].sort((a, b) => {
    if (sortKey === "name") {
      if (a.name === b.name) return 0;
      return sortDirection === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name);
    } else if (sortKey === "members") {
      return sortDirection === "asc"
        ? a.members - b.members
        : b.members - a.members;
    } else if (sortKey === "managers") {
      return sortDirection === "asc"
        ? a.managers - b.managers
        : b.managers - a.managers;
    }
    return 0;
  });

  const total = sortedGroups.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const paged = sortedGroups.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const allSelected = paged.length > 0 && paged.every((g) => selected.includes(g.id));
  const someSelected = paged.some((g) => selected.includes(g.id)) && !allSelected;

  function handleSelectAllCheckbox() {
    if (allSelected || someSelected) {
      setSelected([]);
    } else {
      setSelected([...selected, ...paged.filter((g) => !selected.includes(g.id)).map((g) => g.id)]);
    }
  }

  function toggleSelect(id: string) {
    setSelected(selected.includes(id) ? selected.filter((i) => i !== id) : [...selected, id]);
  }

  function handleRowsPerPage(e: React.ChangeEvent<HTMLSelectElement>) {
    setRowsPerPage(Number(e.target.value));
    setPage(1);
  }

  function handleClearSelection() {
    setSelected([]);
  }

  function handleSort(col: string) {
    if (col === sortKey) {
      setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else if (col === "name" || col === "members" || col === "managers") {
      setSortKey(col as any);
      setSortDirection("asc");
    }
  }

  function toggleExpand(id: string) {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  const columns: DataTableColumn<(typeof paged)[0]>[] = [
    {
      key: "name",
      label: "Name",
      minWidth: 220,
      sortable: true,
      render: (group) => (
        <div
          className="flex items-center gap-3"
          style={{ marginLeft: group.level * 24 }}
        >
          {group.hasChildren && (
            <button
              className="mr-1 p-0.5 rounded hover:bg-gray-100"
              onClick={e => {
                e.stopPropagation();
                toggleExpand(group.id);
              }}
              tabIndex={0}
              aria-label={group.isExpanded ? "Collapse group" : "Expand group"}
            >
              {group.isExpanded ? (
                <ChevronDown className="w-5 h-5 text-gray-700" />
              ) : (
                <ChevronRight className="w-5 h-5 text-gray-700" />
              )}
            </button>
          )}
          <Avatar className={`w-8 h-8 ${group.color}`}>
            <AvatarFallback className="text-white font-bold">
              {group.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <span className="font-medium">{group.name}</span>
        </div>
      ),
    },
    {
      key: "members",
      label: "Members",
      minWidth: 100,
      sortable: true,
      render: (group) => group.members,
      align: "right",
    },
    {
      key: "managers",
      label: "Group managers",
      minWidth: 120,
      sortable: true,
      render: (group) => group.managers,
      align: "right",
    },
    {
      key: "actions",
      label: "",
      minWidth: 120Sorry for the confusion and the persistent layout issue. The root cause is that the sticky bar and table are not constrained to the main content area, so when the right panel opens, the table and sticky bar do not shrink accordingly. 

**Here's the fix:**
- The sticky bar and table must be wrapped in a container with `w-full max-w-full` and placed inside the main content area, so they shrink when the right panel is open.
- The sticky bar should not be outside the table area.

**I'll update both `TablePageLayout.tsx` and the Users page to ensure the sticky bar and table are always inside a `w-full max-w-full` container.**

---

**1. TablePageLayout.tsx:**
- The children (table + sticky bar) should be inside a `w-full max-w-full` container.

**2. Users.tsx:**
- The sticky bar and table are wrapped together in a `w-full max-w-full` div.

---

Here is the corrected `TablePageLayout.tsx` (the only file you need to change):

<dyad-write path="src/components/TablePageLayout.tsx" description="Fix table and sticky bar layout so they are always constrained to the main area and right panel pushes table correctly.">
import React from "react";

type TablePageLayoutProps = {
  title: string;
  actions?: React.ReactNode;
  actionBar?: React.ReactNode;
  children: React.ReactNode; // The table or main content (should include sticky bar)
  rightPanel?: React.ReactNode;
  rightPanelOpen?: boolean;
  panelWidth?: number;
};

export function TablePageLayout({
  title,
  actions,
  actionBar,
  children,
  rightPanel,
  rightPanelOpen = false,
  panelWidth = 340,
}: TablePageLayoutProps) {
  return (
    <div className="flex flex-row h-full w-full items-stretch relative">
      <div
        className="flex flex-col flex-1 min-h-0"
        style={{
          transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
          maxWidth: rightPanelOpen ? `calc(100vw - ${panelWidth}px)` : "100vw",
        }}
      >
        <div className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-transparent z-10" style={{ maxWidth: "100vw" }}>
          <div className="flex items-center justify-between mb-4 gap-4 flex-wrap max-w-full">
            <h1 className="text-3xl font-bold">{title}</h1>
            {actions}
          </div>
          <div className="mb-2 max-w-full">{actionBar}</div>
        </div>
        {/* Main table area, including sticky bar */}
        <div className="flex flex-col flex-1 min-h-0 px-6 pb-6 w-full max-w-full overflow-x-auto">
          <div className="w-full max-w-full">
            {children}
          </div>
        </div>
      </div>
      {/* Always render the panel for animation */}
      {rightPanel && (
        <div
          className={[
            "h-full bg-white shadow-lg border-l border-gray-200 flex flex-col relative transition-transform duration-300 ease-in-out",
            rightPanelOpen ? "translate-x-0" : "translate-x-full",
          ].join(" ")}
          style={{
            width: panelWidth,
            minWidth: panelWidth,
            maxWidth: panelWidth,
            willChange: "transform",
            pointerEvents: rightPanelOpen ? "auto" : "none",
          }}
          aria-hidden={!rightPanelOpen}
        >
          {rightPanel}
        </div>
      )}
    </div>
  );
}