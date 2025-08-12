import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Plus, Download, SlidersHorizontal, ArrowUp, ArrowDown, ChevronRight, ChevronDown, Users, Trash2, MoreVertical } from "lucide-react";
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { RightPanel } from "@/components/RightPanel";
import { AddUserGroupModal } from "./AddUserGroupModal";
import { INITIAL_USER_GROUPS, INITIAL_USERS, UserGroup } from "@/data/initialModel";

// ... unchanged code ...

export function UserGroupsTable() {
  // ... unchanged state ...
  const navigate = useNavigate();

  // ... unchanged code ...

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white relative">
      {/* ... unchanged ... */}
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
                  onClick={() => navigate(`/admin/people/groups/${group.id}`)}
                  tabIndex={0}
                >
                  {/* ... unchanged ... */}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        {/* ... unchanged ... */}
      </div>
      {/* RightPanel ... */}
    </div>
  );
}