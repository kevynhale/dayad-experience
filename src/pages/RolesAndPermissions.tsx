import React, { useState } from "react";
// ...imports unchanged...

export default function RolesAndPermissions({
  sideNavExpanded = true,
}: {
  sideNavExpanded?: boolean;
}) {
  // ...state and logic unchanged...

  return (
    <div className="flex flex-col min-h-0 min-w-0 h-full bg-white dark:bg-[#23272c] relative">
      <AddRoleModal open={addRoleOpen} onOpenChange={setAddRoleOpen} onCreate={handleAddRole} />
      <div className="flex flex-1 min-h-0 min-w-0 h-full relative" style={{ position: "relative" }}>
        {/* Main content area */}
        <div
          className="flex flex-col flex-1 min-h-0 min-w-0 h-full"
          style={{
            marginRight: panelOpen ? PANEL_WIDTH : 0,
            transition: "margin-right 0.3s cubic-bezier(.4,1,.4,1)",
          }}
        >
          {/* ...header and tabs... */}
          <Tabs
            value={tab}
            onValueChange={(v) => {
              if (v === "roles") navigate("/people/roles");
              else navigate("/people/roles/permissions");
            }}
            className="w-full"
          >
            <TabsContent value="roles" className="pt-4 flex-1 flex flex-col">
              {/* ...search bar... */}
              <div
                className="flex-1 flex flex-col min-h-0 min-w-0 px-6 pb-6"
              >
                <div className="w-full overflow-hidden bg-white dark:bg-[#23272c] max-w-full min-h-0 flex-1 flex flex-col" style={{ minWidth: 400 }}>
                  <table className="w-full text-sm border-t border-gray-200 dark:border-[#23272c]" style={{ minWidth: 700 }}>
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-[#23272c]">
                        {columnOrder.map((colKey) => {
                          if (!visible[colKey]) return null;
                          const col = columns.find(c => c.key === colKey)!;
                          return (
                            <th
                              key={colKey}
                              className="text-left font-bold py-3 px-4 bg-white dark:bg-[#23272c] text-black dark:text-white"
                            >
                              {col.label}
                            </th>
                          );
                        })}
                      </tr>
                    </thead>
                    {/* ...rest of table... */}
                  </table>
                </div>
                {/* ...pagination... */}
              </div>
            </TabsContent>
            {/* Permissions tab: remove flex-1/flex so table only takes needed space */}
            <TabsContent value="permissions" className="min-h-0 min-w-0 px-6 pb-6 pt-0">
              {/* 20px space between tab row and permissions table */}
              <div style={{ height: 20 }} />
              <div className="w-full overflow-hidden bg-white dark:bg-[#23272c] max-w-full min-h-0 flex flex-col" style={{ minWidth: 400 }}>
                <table className="w-full text-sm border-t border-gray-200 dark:border-[#23272c]" style={{ minWidth: 700 }}>
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-[#23272c]">
                      <th className="text-left font-bold py-3 px-4 bg-white dark:bg-[#23272c] text-black dark:text-white min-w-[320px]">
                        Permission
                      </th>
                      <th className="text-right font-bold py-3 px-4 bg-white dark:bg-[#23272c] text-black dark:text-white min-w-[80px]">
                        Users with permission
                      </th>
                    </tr>
                  </thead>
                  {/* ...rest of table... */}
                </table>
              </div>
            </TabsContent>
          </Tabs>
        </div>
        {/* ...right panel... */}
      </div>
    </div>
  );
}