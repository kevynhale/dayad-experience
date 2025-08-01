import React, { useState } from "react";
// ...imports unchanged...

export function UserGroupsTable() {
  // ...state and logic unchanged...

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
        {/* ...header unchanged... */}
      </div>
      <div
        className="flex flex-col flex-1 min-h-0 px-6 pb-6 min-w-0 transition-all duration-300 ease-in-out"
        style={{
          marginRight: panelOpen ? PANEL_WIDTH : 0,
        }}
      >
        <div className="flex-1 min-h-0 rounded overflow-x-auto w-full max-w-full min-w-0 bg-white dark:bg-[#23272c]">
          <table className="w-full text-sm border-t border-gray-200 dark:border-[#23272c]" style={{ minWidth: 700 }}>
            <thead>
              <tr className="border-b border-gray-200 dark:border-[#23272c]">
                {orderedColumns.map((colKey) => {
                  if (!visible[colKey]) return null;
                  let thLabel = "";
                  if (colKey === "name") thLabel = "Name";
                  if (colKey === "members") thLabel = "Members";
                  if (colKey === "managers") thLabel = "Managers";
                  return (
                    <th
                      key={colKey}
                      className="px-4 py-3 text-left font-bold bg-white dark:bg-[#23272c] text-black dark:text-white"
                    >
                      {thLabel}
                    </th>
                  );
                })}
                <th className="px-4 py-3 text-right min-w-[80px] bg-white dark:bg-[#23272c]"></th>
              </tr>
            </thead>
            {/* ...rest of table... */}
          </table>
        </div>
        {/* ...pagination... */}
      </div>
      {/* ...right panel... */}
    </div>
  );
}