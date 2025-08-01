import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Download, SlidersHorizontal, ArrowUp, ArrowDown, ChevronRight, ChevronDown, Users, Trash2, MoreVertical } from "lucide-react";
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { RightPanel } from "@/components/RightPanel";
import { AddUserGroupModal } from "./AddUserGroupModal";

const GROUP_COLORS = [
  "#a3a3a3", "#60a5fa", "#fbbf24", "#34d399", "#f87171", "#f472b6", "#facc15", "#38bdf8", "#818cf8", "#fca5a5",
];

export type UserGroup = {
  id: number;
  name: string;
  members: number;
  managers: number;
  color: string;
  children?: UserGroup[];
  parentId?: number | null;
};

export const INITIAL_USER_GROUPS: UserGroup[] = [
  { id: 1, name: "Administrators", members: 28, managers: 0, color: GROUP_COLORS[0] },
  { id: 2, name: "Contact Center Access", members: 23, managers: 1, color: GROUP_COLORS[1] },
  { id: 3, name: "International Dialers", members: 2, managers: 0, color: GROUP_COLORS[2] },
  { id: 4, name: "Phone Support", members: 5, managers: 0, color: GROUP_COLORS[3] },
  { id: 5, name: "Supervisors", members: 13, managers: 0, color: GROUP_COLORS[4] },
  {
    id: 6,
    name: "Support",
    members: 10,
    managers: 1,
    color: GROUP_COLORS[5],
    children: [
      { id: 7, name: "Sales Support", members: 8, managers: 1, color: GROUP_COLORS[6], parentId: 6 },
      { id: 8, name: "Admin Support", members: 7, managers: 0, color: GROUP_COLORS[7], parentId: 6 },
    ],
  },
  { id: 9, name: "Test", members: 1, managers: 0, color: GROUP_COLORS[8] },
];

function flattenGroups(
  groups: UserGroup[],
  expanded: Record<number, boolean>,
  parentId: number | null = null,
  depth = 0
): Array<{ group: UserGroup; depth: number }> {
  let result: Array<{ group: UserGroup; depth: number }> = [];
  for (const group of groups) {
    if (group.parentId === parentId || (!group.parentId && parentId === null)) {
      result.push({ group, depth });
      if (group.children && expanded[group.id]) {
        result = result.concat(flattenGroups(group.children, expanded, group.id, depth + 1));
      }
    }
  }
  return result;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const PAGE_SIZE_OPTIONS = [25, 50, 100];

type ColumnKey = "name" | "members" | "managers";
const DEFAULT_VISIBLE: Record<ColumnKey, boolean> = {
  name: true,
  members: true,
  managers: true,
};
const DEFAULT_ORDER: ColumnKey[] = ["name", "members", "managers"];
const PANEL_WIDTH = 340;

export function UserGroupsTable() {
  const [groups, setGroups] = useState<UserGroup[]>(INITIAL_USER_GROUPS);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number[]>([]);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZE_OPTIONS[0]);
  const [nameSort, setNameSort] = useState<"asc" | "desc">("asc");
  const [visible, setVisible] = useState<Record<ColumnKey, boolean>>(DEFAULT_VISIBLE);
  const [columnOrder, setColumnOrder] = useState<ColumnKey[]>([...DEFAULT_ORDER]);
  const [panelOpen, setPanelOpen] = useState(false);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  function filterGroups(groups: UserGroup[]): UserGroup[] {
    if (!search.trim()) return groups;
    return groups
      .map((g) => {
        if (g.children) {
          const filteredChildren = filterGroups(g.children);
          if (
            g.name.toLowerCase().includes(search.toLowerCase()) ||
            filteredChildren.length > 0
          ) {
            return { ...g, children: filteredChildren };
          }
          return null;
        }
        if (g.name.toLowerCase().includes(search.toLowerCase())) return g;
        return null;
      })
      .filter(Boolean) as UserGroup[];
  }

  const filteredGroups = filterGroups(groups);
  function sortGroups(groups: UserGroup[]): UserGroup[] {
    const sorted = [...groups].sort((a, b) => {
      if (a.name === b.name) return 0;
      if (nameSort === "asc") return a.name.localeCompare(b.name);
      return b.name.localeCompare(a.name);
    });
    return sorted.map((g) =>
      g.children ? { ...g, children: g.children } : g
    );
  }
  const sortedGroups = sortGroups(filteredGroups);
  const flat = flattenGroups(sortedGroups, expanded);

  const total = flat.length;
  const pageCount = Math.ceil(total / rowsPerPage);
  const paged = flat.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const allSelected = paged.length > 0 && paged.every((g) => selected.includes(g.group.id));
  const someSelected = paged.some((g) => selected.includes(g.group.id)) && !allSelected;

  function handleSelectAllCheckbox() {
    if (allSelected || someSelected) {
      setSelected([]);
    } else {
      setSelected([
        ...selected,
        ...paged.filter((g) => !selected.includes(g.group.id)).map((g) => g.group.id),
      ]);
    }
  }
  function toggleSelect(id: number) {
    setSelected(selected.includes(id) ? selected.filter((i) => i !== id) : [...selected, id]);
  }
  function handleRowsPerPage(e: React.ChangeEvent<HTMLSelectElement>) {
    setRowsPerPage(Number(e.target.value));
    setPage(1);
  }
  function handleClearSelection() {
    setSelected([]);
  }
  function handleNameSort() {
    setNameSort((prev) => (prev === "asc" ? "desc" : "asc"));
  }
  function handleToggleExpand(id: number) {
    setExpanded((exp) => ({ ...exp, [id]: !exp[id] }));
  }

  const tablePanelProps = {
    visible,
    onToggle: (key: ColumnKey) => {
      if (key === "name") return;
      setVisible((v) => ({ ...v, [key]: !v[key] }));
    },
    onReset: () => {
      setVisible(DEFAULT_VISIBLE);
      setColumnOrder([...DEFAULT_ORDER]);
    },
    density: "comfortable",
    onDensityChange: () => {},
    columnOrder,
    onColumnOrderChange: setColumnOrder,
    mode: "table" as const,
  };

  const orderedColumns: ColumnKey[] = columnOrder;
  const shiftStyle = panelOpen
    ? {
        marginRight: PANEL_WIDTH,
        transition: "margin-right 0.3s cubic-bezier(.4,1,.4,1)",
      }
    : {
        marginRight: 0,
        transition: "margin-right 0.3s cubic-bezier(.4,1,.4,1)",
      };

  // --- Selection Bar (4 selection icons, divider, then download and modify table) ---
  const selectionBar = (
    <div className="flex items-center w-full min-h-[40px]" style={shiftStyle}>
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="relative w-56 ml-0">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"/>
            </svg>
          </span>
          <input
            className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 dark:bg-[#181c20] text-gray-700 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:bg-gray-100 dark:focus:bg-[#181c20] border-0 shadow-none"
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            type="text"
            aria-label="Search"
          />
        </div>
        <span className="text-base text-black dark:text-white font-medium ml-2">{selected.length} selected</span>
        <div className="h-6 w-px bg-gray-200 dark:bg-[#23272c] mx-2" />
        <button
          className="text-base font-semibold text-black dark:text-white hover:underline"
          onClick={() => setSelected(flat.map(({ group }) => group.id))}
          tabIndex={0}
          type="button"
        >
          Select all {flat.length}
        </button>
        <button
          className="ml-2 text-base font-normal text-black dark:text-white hover:underline"
          onClick={handleClearSelection}
          tabIndex={0}
          type="button"
        >
          Clear
        </button>
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-0">
        {/* 4 selection icons */}
        <Button variant="ghost" size="icon" className="text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-[#23272c]" tabIndex={0}>
          <Users className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-[#23272c]" tabIndex={0}>
          <Download className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-[#23272c]" tabIndex={0}>
          <Trash2 className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-[#23272c]" tabIndex={0}>
          <MoreVertical className="w-5 h-5" />
        </Button>
        {/* Divider */}
        <div className="h-6 w-px bg-gray-200 dark:bg-[#23272c] mx-2" />
        {/* Download and modify table */}
        <Button
          variant="ghost"
          size="icon"
          className="text-blue-700 dark:text-blue-400 p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
          aria-label="Export"
        >
          <Download className="w-5 h-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-blue-700 dark:text-blue-400 p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
          aria-label="Modify table"
          onClick={() => setPanelOpen(true)}
        >
          <SlidersHorizontal className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );

  // --- Default Top Bar ---
  const defaultBar = (
    <div className="flex items-center w-full min-h-[40px] mb-2" style={shiftStyle}>
      <div className="flex items-center gap-4 flex-shrink-0">
        <div className="relative w-56">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"/>
            </svg>
          </span>
          <input
            className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 dark:bg-[#181c20] text-gray-700 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:bg-gray-100 dark:focus:bg-[#181c20] border-0 shadow-none"
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            type="text"
            aria-label="Search"
          />
        </div>
        <button
          className="text-black dark:text-white font-medium px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-[#23272c] transition"
          onClick={handleSelectAllCheckbox}
        >
          Select all {total}
        </button>
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-0">
        <div className="h-6 w-px bg-gray-200 dark:bg-[#23272c] mr-2" />
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="text-blue-700 dark:text-blue-400 p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
            aria-label="Export"
          >
            <Download className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-blue-700 dark:text-blue-400 p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
            aria-label="Modify table"
            onClick={() => setPanelOpen(true)}
          >
            <SlidersHorizontal className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );

  function handleAddUserGroup(name: string, parentId: number | null) {
    const newId = Math.max(...flattenGroups(groups, {}, null, 0).map(g => g.group.id)) + 1;
    const color = GROUP_COLORS[newId % GROUP_COLORS.length];
    const newGroup: UserGroup = {
      id: newId,
      name,
      members: 0,
      managers: 0,
      color,
      parentId: parentId ?? null,
    };
    if (!parentId) {
      setGroups(prev => [...prev, newGroup]);
    } else {
      function addToParent(list: UserGroup[]): UserGroup[] {
        return list.map(g => {
          if (g.id === parentId) {
            return {
              ...g,
              children: g.children ? [...g.children, newGroup] : [newGroup],
            };
          }
          if (g.children) {
            return { ...g, children: addToParent(g.children) };
          }
          return g;
        });
      }
      setGroups(prev => addToParent(prev));
      setExpanded(exp => ({ ...exp, [parentId]: true }));
    }
  }

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white relative">
      <AddUserGroupModal
        open={addModalOpen}
        onOpenChange={setAddModalOpen}
        onSave={handleAddUserGroup}
        groups={groups}
      />
      <div
        className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-transparent z-10"
        style={{ maxWidth: "100vw", ...shiftStyle }}
      >
        <div className="flex items-center justify-between mb-4 gap-4 flex-wrap max-w-full">
          <h1 className="text-3xl font-bold text-black dark:text-white">User groups</h1>
          <Button
            className="bg-black dark:bg-[#181c20] text-white hover:bg-gray-900 dark:hover:bg-[#23272c] flex items-center gap-2 px-4 py-2 rounded"
            size="sm"
            onClick={() => setAddModalOpen(true)}
          >
            <Plus className="w-5 h-5 mr-1" />
            Add user group
          </Button>
        </div>
        {selected.length > 0 ? selectionBar : defaultBar}
      </div>
      <div
        className="flex flex-col flex-1 min-h-0 px-6 pb-6 min-w-0 transition-all duration-300 ease-in-out"
        style={{
          marginRight: panelOpen ? PANEL_WIDTH : 0,
        }}
      >
        <div className="flex-1 min-h-0 rounded overflow-x-auto w-full max-w-full min-w-0 bg-white dark:bg-[#23272c]">
          <table className="w-full text-sm" style={{ minWidth: 700 }}>
            <thead>
              <tr className="border-t border-b border-gray-200 dark:border-[#23272c]">
                {orderedColumns.map((colKey) => {
                  if (!visible[colKey]) return null;
                  if (colKey === "name") {
                    return (
                      <th key={colKey} className="px-2 py-3 text-left min-w-[180px] font-bold bg-white dark:bg-[#23272c]">
                        <div className="flex items-center gap-2">
                          <SquareCheckbox
                            checked={allSelected}
                            indeterminate={someSelected}
                            onCheckedChange={handleSelectAllCheckbox}
                            aria-label="Select all"
                            className="w-4 h-4"
                            iconClassName="w-3 h-3"
                          />
                          <button
                            type="button"
                            onClick={handleNameSort}
                            className="p-0 m-0 bg-transparent border-0 focus:outline-none flex items-center"
                            aria-label="Sort by name"
                            tabIndex={0}
                          >
                            {nameSort === "asc" ? (
                              <ArrowUp className="w-4 h-4 text-gray-500 dark:text-gray-300" />
                            ) : (
                              <ArrowDown className="w-4 h-4 text-gray-500 dark:text-gray-300" />
                            )}
                          </button>
                          <span className="font-bold">Name</span>
                        </div>
                      </th>
                    );
                  }
                  if (colKey === "members") {
                    return (
                      <th key={colKey} className="px-2 py-3 text-left min-w-[120px] font-bold bg-white dark:bg-[#23272c]">Members</th>
                    );
                  }
                  if (colKey === "managers") {
                    return (
                      <th key={colKey} className="px-2 py-3 text-left min-w-[120px] font-bold bg-white dark:bg-[#23272c]">Group managers</th>
                    );
                  }
                  return null;
                })}
                <th className="w-1"></th>
              </tr>
            </thead>
            <tbody>
              {paged.length === 0 && (
                <tr>
                  <td colSpan={orderedColumns.length + 1} className="text-center py-8 text-gray-400 dark:text-gray-500">
                    No user groups found.
                  </td>
                </tr>
              )}
              {paged.map(({ group, depth }) => (
                <tr
                  key={group.id}
                  className={`border-b border-gray-100 dark:border-[#23272c] group hover:bg-gray-100`}
                  onMouseEnter={() => setHoveredRow(group.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                  style={{ background: hoveredRow === group.id ? "#f3f5f7" : undefined }}
                >
                  {orderedColumns.map((colKey) => {
                    if (!visible[colKey]) return null;
                    if (colKey === "name") {
                      return (
                        <td key={colKey} className="px-2 py-3">
                          <div
                            className="flex items-center"
                            style={{
                              marginLeft: depth === 0 ? 0 : 32 + (depth - 1) * 24,
                            }}
                          >
                            {group.children && (
                              <button
                                type="button"
                                className="mr-1 p-0.5 rounded hover:bg-gray-100"
                                aria-label={expanded[group.id] ? "Collapse group" : "Expand group"}
                                onClick={() => handleToggleExpand(group.id)}
                                tabIndex={0}
                              >
                                {expanded[group.id] ? (
                                  <ChevronDown className="w-5 h-5 text-gray-700" />
                                ) : (
                                  <ChevronRight className="w-5 h-5 text-gray-700" />
                                )}
                              </button>
                            )}
                            <SquareCheckbox
                              checked={selected.includes(group.id)}
                              onCheckedChange={() => toggleSelect(group.id)}
                              aria-label={`Select ${group.name}`}
                              className="w-4 h-4 mr-2"
                              iconClassName="w-3 h-3"
                            />
                            <span
                              className="inline-flex items-center justify-center rounded-full font-bold text-white mr-2"
                              style={{
                                width: 32,
                                height: 32,
                                background: group.color,
                                fontSize: 15,
                                fontFamily: "sans-serif",
                                userSelect: "none",
                              }}
                              title={group.name}
                            >
                              {getInitials(group.name)}
                            </span>
                            <span className="font-medium text-black dark:text-white">{group.name}</span>
                          </div>
                        </td>
                      );
                    }
                    if (colKey === "members") {
                      return (
                        <td key={colKey} className="px-2 py-3 text-black dark:text-white">{group.members}</td>
                      );
                    }
                    if (colKey === "managers") {
                      return (
                        <td key={colKey} className="px-2 py-3 text-black dark:text-white">{group.managers}</td>
                      );
                    }
                    return null;
                  })}
                  <td className="px-2 py-3 text-right align-middle">
                    <div
                      className={`flex items-center gap-2 justify-end transition-opacity duration-150 ${
                        hoveredRow === group.id ? "opacity-100" : "opacity-0 pointer-events-none"
                      }`}
                      style={{ minWidth: 0 }}
                    >
                      <button
                        className="bg-white border border-gray-200 rounded p-1 hover:bg-gray-50"
                        title="Manage members"
                        type="button"
                        tabIndex={hoveredRow === group.id ? 0 : -1}
                        style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center" }}
                      >
                        <Users className="w-5 h-5 text-blue-600" />
                      </button>
                      <button
                        className="bg-white border border-gray-200 rounded p-1 hover:bg-gray-50"
                        title="Export"
                        type="button"
                        tabIndex={hoveredRow === group.id ? 0 : -1}
                        style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center" }}
                      >
                        <Download className="w-5 h-5 text-blue-600" />
                      </button>
                      <button
                        className="bg-white border border-gray-200 rounded p-1 hover:bg-gray-50"
                        title="Delete"
                        type="button"
                        tabIndex={hoveredRow === group.id ? 0 : -1}
                        style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center" }}
                      >
                        <Trash2 className="w-5 h-5 text-blue-600" />
                      </button>
                      <button
                        className="bg-white border border-gray-200 rounded p-1 hover:bg-gray-50"
                        title="More"
                        type="button"
                        tabIndex={hoveredRow === group.id ? 0 : -1}
                        style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center" }}
                      >
                        <MoreVertical className="w-5 h-5 text-blue-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="sticky bottom-0 left-0 right-0 bg-white dark:bg-[#23272c] border-t border-gray-200 dark:border-[#23272c] z-10 flex items-center justify-between mt-2 flex-wrap gap-2 px-0 py-3">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 dark:text-gray-300">Rows per page</span>
            <select
              className="border border-gray-300 dark:border-[#23272c] rounded px-2 py-1 text-sm bg-white dark:bg-[#23272c] text-gray-900 dark:text-white"
              value={rowsPerPage}
              onChange={handleRowsPerPage}
            >
              {PAGE_SIZE_OPTIONS.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">
            {total === 0
              ? "0"
              : `${(page - 1) * rowsPerPage + 1}-${Math.min(page * rowsPerPage, total)} of ${total}`}
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full text-black dark:text-white"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Button>
            <span className="text-sm text-black dark:text-white">{`Page ${page}/${pageCount || 1}`}</span>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full text-black dark:text-white"
              disabled={page === pageCount || pageCount === 0}
              onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
            >
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Button>
          </div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          height: "100%",
          width: PANEL_WIDTH,
          minWidth: PANEL_WIDTH,
          maxWidth: PANEL_WIDTH,
          zIndex: 30,
          pointerEvents: panelOpen ? "auto" : "none",
          transition: "transform 0.3s cubic-bezier(.4,1,.4,1)",
          transform: panelOpen ? "translateX(0)" : `translateX(${PANEL_WIDTH}px)`,
          display: "flex",
        }}
      >
        <RightPanel
          type={panelOpen ? "table" : null}
          open={panelOpen}
          onClose={() => setPanelOpen(false)}
          tablePanelProps={tablePanelProps}
        />
      </div>
    </div>
  );
}

export default UserGroupsTable;