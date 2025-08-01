import React, { useState } from "react";
// ...imports unchanged...

export function InboxTable({
  // ...props unchanged...
}: InboxTableProps) {
  // ...state and logic unchanged...

  const rowPad = density === "compact" ? "py-2" : "py-3";
  const cellPad = density === "compact" ? "px-2" : "px-4";

  // ...rest unchanged...

  return (
    <div className="flex flex-row h-full w-full items-stretch relative min-w-0">
      <div
        className="relative flex-1 min-w-0 h-full"
        style={{
          marginRight: rightPanelOpen ? PANEL_WIDTH : 0,
          transition: "margin-right 0.3s cubic-bezier(.4,1,.4,1)",
        }}
      >
        <div className="flex flex-col min-h-0 min-w-0 h-full transition-all duration-300 ease-in-out">
          {/* ...top bar... */}
          <div className="flex flex-col flex-1 min-h-0 px-6 pb-6 min-w-0">
            <div
              className="flex-1 min-h-0 rounded overflow-x-auto w-full max-w-full min-w-0 bg-white dark:bg-[#23272c]"
              style={{
                transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
              }}
            >
              <table className="w-full text-sm border-t border-gray-200 dark:border-[#23272c]" style={{ minWidth: 700 }}>
                <thead>
                  <tr className="border-b border-gray-200 dark:border-[#23272c]">
                    {columnOrder.map((colKey) => {
                      if (!visible[colKey]) return null;
                      let thLabel = "";
                      if (colKey === "name") thLabel = "Name";
                      if (colKey === "channels") thLabel = "Channels";
                      if (colKey === "team") thLabel = "Team";
                      return (
                        <th
                          key={colKey}
                          className={`${cellPad} ${rowPad} text-left font-bold bg-white dark:bg-[#23272c] text-black dark:text-white`}
                        >
                          {colKey === "name" ? (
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
                          ) : thLabel}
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
        </div>
      </div>
    </div>
  );
}