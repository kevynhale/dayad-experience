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

function flattenGroups(groups: Group[], expanded: Set<string>, parentId: string | null = null, level = 0): Array<Group & { level: number; hasChildren: boolean; isExpanded: boolean }> {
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

export default function UserGroups() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [hovered, setHovered] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Set<string>>(getInitialExpanded(GROUPS));

  // Flattened, filtered groups for table display
  const filteredGroups = flattenGroups(
    GROUPS.filter(g => g.name.toLowerCase().includes(search.toLowerCase())),
    expanded
  );

  const allSelected = filteredGroups.length > 0 && filteredGroups.every(g => selected.includes(g.id));
  const someSelected = filteredGroups.some(g => selected.includes(g.id)) && !allSelected;

  function handleSelectAll() {
    if (allSelected || someSelected) {
      setSelected([]);
    } else {
      setSelected(filteredGroups.map(g => g.id));
    }
  }

  function toggleSelect(id: string) {
    setSelected(selected.includes(id) ? selected.filter(i => i !== id) : [...selected, id]);
  }

  function toggleExpand(id: string) {
    setExpanded(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  const columns: DataTableColumn<(typeof filteredGroups)[0]>[] = [
    {
      key: "name",
      label: "Name",
      minWidth: 220,
      sortable: true,
      render: (group) => (
        <div className="flex items-center gap-3" style={{ marginLeft: group.level * 24 }}>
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
      render: (group) => group.members,
      align: "right",
    },
    {
      key: "managers",
      label: "Group managers",
      minWidth: 120,
      render: (group) => group.managers,
      align: "right",
    },
    {
      key: "actions",
      label: "",
      minWidth: 120,
      render: (group) =>
        hovered === group.id || selected.includes(group.id) ? (
          <div className="flex gap-1 justify-end">
            <Button variant="ghost" size="icon" className="hover:bg-gray-100" tabIndex={0}>
              <Users className="w-5 h-5 text-blue-700" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:bg-gray-100" tabIndex={0}>
              <UserCog className="w-5 h-5 text-blue-700" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:bg-gray-100" tabIndex={0}>
              <Download className="w-5 h-5 text-blue-700" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:bg-gray-100" tabIndex={0}>
              <Trash2 className="w-5 h-5 text-blue-700" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:bg-gray-100" tabIndex={0}>
              <MoreVertical className="w-5 h-5 text-blue-700" />
            </Button>
          </div>
        ) : null,
      align: "right",
    },
  ];

  return (
    <TablePageLayout
      title="User groups"
      actions={
        <Button className="bg-black text-white hover:bg-gray-900 flex items-center gap-2 px-4 py-2 rounded" size="sm">
          + Add user group
        </Button>
      }
      actionBar={
        <div className="flex items-center w-full min-h-[40px]">
          <div className="flex items-center gap-4 flex-shrink-0">
            <div className="relative w-56">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"/>
                </svg>
              </span>
              <input
                className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-gray-100 border-0 shadow-none"
                placeholder="Search..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                type="text"
                aria-label="Search"
              />
            </div>
          </div>
          <div className="flex-1" />
        </div>
      }
      rightPanel={null}
      rightPanelOpen={false}
    >
      <div
        className="flex-1 min-h-0 overflow-y-auto bg-white rounded"
        style={{
          transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
        }}
      >
        <DataTable
          columns={columns}
          rows={filteredGroups}
          rowKey={g => g.id}
          selected={selected}
          onSelect={setSelected}
          onToggleRow={toggleSelect}
          allSelected={allSelected}
          someSelected={someSelected}
          onSelectAll={handleSelectAll}
          density="comfortable"
          emptyMessage="No user groups found."
          // Add row hover effect for actions
          // @ts-ignore
          onRowMouseEnter={row => setHovered(row.id)}
          // @ts-ignore
          onRowMouseLeave={() => setHovered(null)}
        />
      </div>
    </TablePageLayout>
  );
}