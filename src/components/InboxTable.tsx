import React, { useState } from "react";
import { Button } from "@/components/ui/button";
// ... other imports ...
import { useNavigate } from "react-router-dom";

// ... unchanged code ...

export function InboxTable({
  inboxes,
  onOpenTablePanel,
  visible: visibleProp,
  density: densityProp,
  columnOrder: columnOrderProp,
  setVisible,
  setDensity,
  setColumnOrder,
  rightPanelOpen = false,
  onRowClick,
}: InboxTableProps) {
  // ... unchanged state ...
  const navigate = useNavigate();

  // ... unchanged code ...

  return (
    <div className="flex flex-row h-full w-full items-stretch relative min-w-0">
      <div
        className="relative flex-1 min-w-0 h-full"
        style={{
          marginRight: rightPanelOpen ? 340 : 0,
          transition: "margin-right 0.3s cubic-bezier(.4,1,.4,1)",
        }}
      >
        {/* ... unchanged ... */}
        <div className="flex flex-col flex-1 min-h-0 px-6 pb-6 min-w-0">
          <div
            className="flex-1 min-h-0 rounded overflow-x-auto w-full max-w-full min-w-0 bg-white dark:bg-[#23272c]"
            style={{
              transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
            }}
          >
            <table className="w-full text-sm" style={{ minWidth: 700 }}>
              <thead>
                {/* ... unchanged ... */}
              </thead>
              <tbody>
                {paged.map((inbox) => {
                  // ... unchanged ...
                  return (
                    <tr
                      key={inbox.id}
                      className="border-b border-gray-100 dark:border-[#23272c] hover:bg-gray-50 dark:hover:bg-[#23272c] cursor-pointer transition"
                      onClick={() => navigate(`/admin/inbox/inboxes/${inbox.id}`)}
                      tabIndex={0}
                      style={{ userSelect: "none" }}
                    >
                      {/* ... unchanged ... */}
                    </tr>
                  );
                })}
                {paged.length === 0 && (
                  <tr>
                    <td colSpan={columnOrder.length} className="text-center py-8 text-gray-400 dark:text-gray-500">
                      No inboxes found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {/* Pagination ... */}
        </div>
      </div>
    </div>
  );
}