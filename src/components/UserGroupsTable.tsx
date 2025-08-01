import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Plus, Download, SlidersHorizontal, ArrowUp, ArrowDown, ChevronRight, ChevronDown, Users, Trash2, MoreVertical } from "lucide-react";
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { RightPanel } from "@/components/RightPanel";
import { AddUserGroupModal } from "./AddUserGroupModal";

// ... (rest of code unchanged above)

export function UserGroupsTable() {
  // ... (all state hooks unchanged)
  const navigate = useNavigate();

  // ... (all logic unchanged)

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
              {/* ... unchanged ... */}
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
                  className={`border-b border-gray-100 dark:border-[#23272c] group hover:bg-gray-100 cursor-pointer`}
                  onMouseEnter={() => setHoveredRow(group.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                  style={{ background: hoveredRow === group.id ? "#f3f5f7" : undefined }}
                  onClick={() => navigate(`/people/groups/${group.id}`)}
                  tabIndex={0}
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
                                onClick={e => {
                                  e.stopPropagation();
                                  handleToggleExpand(group.id);
                                }}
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
                              onCheckedChange={e => {
                                e.stopPropagation();
                                toggleSelect(group.id);
                              }}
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
                        onClick={e => e.stopPropagation()}
                      >
                        <Users className="w-5 h-5 text-blue-600" />
                      </button>
                      <button
                        className="bg-white border border-gray-200 rounded p-1 hover:bg-gray-50"
                        title="Export"
                        type="button"
                        tabIndex={hoveredRow === group.id ? 0 : -1}
                        style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center" }}
                        onClick={e => e.stopPropagation()}
                      >
                        <Download className="w-5 h-5 text-blue-600" />
                      </button>
                      <button
                        className="bg-white border border-gray-200 rounded p-1 hover:bg-gray-50"
                        title="Delete"
                        type="button"
                        tabIndex={hoveredRow === group.id ? 0 : -1}
                        style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center" }}
                        onClick={e => e.stopPropagation()}
                      >
                        <Trash2 className="w-5 h-5 text-blue-600" />
                      </button>
                      <button
                        className="bg-white border border-gray-200 rounded p-1 hover:bg-gray-50"
                        title="More"
                        type="button"
                        tabIndex={hoveredRow === group.id ? 0 : -1}
                        style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center" }}
                        onClick={e => e.stopPropagation()}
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
        {/* ... pagination unchanged ... */}
      </div>
      {/* ... right panel unchanged ... */}
    </div>
  );
}

export default UserGroupsTable;