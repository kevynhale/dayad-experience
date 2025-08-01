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
  Minus,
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

// ... (rest of the code remains unchanged)

const rowPad = density === "compact" ? "py-2" : "py-3";
const cellPad = density === "compact" ? "px-2" : "px-4"; // px-4 for standard

// ... (rest of the code remains unchanged)

return (
  <div className="flex flex-row h-full w-full items-stretch relative min-w-0">
    <div className="relative flex-1 min-w-0 h-full">
      <div
        className="flex flex-col min-h-0 min-w-0 h-full transition-all duration-300 ease-in-out"
      >
        <div
          ref={headerRef}
          className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-transparent z-10"
          style={{ maxWidth: "100vw" }}
        >
          <div className="flex items-center justify-between mb-4 gap-4 flex-wrap max-w-full">
            {!hideTitle && (
              <h1 className="text-3xl font-bold text-black dark:text-white">Users</h1>
            )}
            {!hideAddButton && (
              <Button className="bg-black dark:bg-[#181c20] text-white hover:bg-gray-900 dark:hover:bg-[#23272c] flex items-center gap-2 px-4 py-2 rounded" size="sm">
                <Plus className="w-5 h-5 mr-1" />
                Add user
              </Button>
            )}
          </div>
          <div className="mb-2 max-w-full">
            {selected.length > 0 ? selectionBar : defaultBar}
          </div>
        </div>
        <div className="flex flex-col flex-1 min-h-0 px-6 pb-6 min-w-0">
          <div
            className="flex-1 min-h-0 rounded overflow-x-auto w-full max-w-full min-w-0 bg-white dark:bg-[#23272c]"
            style={{
              transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
            }}
          >
            <table className="w-full text-sm border-t border-gray-200 dark:border-[#23272c]" style={{ minWidth: 900 }}>
              <thead>
                <tr className="border-b border-gray-200 dark:border-[#23272c]">
                  {orderedColumns.map((colKey) => {
                    if (!visible[colKey]) return null;
                    if (colKey === "name") {
                      return (
                        <th key={colKey} className={`${cellPad} ${rowPad} text-left font-bold bg-white dark:bg-[#23272c] text-black dark:text-white`}>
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
                    if (colKey === "email") {
                      return (
                        <th key={colKey} className={`${cellPad} ${rowPad} text-left font-bold bg-white dark:bg-[#23272c] text-black dark:text-white`}>Email</th>
                      );
                    }
                    if (colKey === "status") {
                      return (
                        <th key={colKey} className={`${cellPad} ${rowPad} text-left font-bold bg-white dark:bg-[#23272c] text-black dark:text-white`}>
                          <div className="flex items-center gap-1">
                            <span className="font-bold">Status</span>
                            <Info className="w-4 h-4 text-gray-900 dark:text-gray-200" />
                          </div>
                        </th>
                      );
                    }
                    if (colKey === "role") {
                      return (
                        <th key={colKey} className={`${cellPad} ${rowPad} text-left font-bold bg-white dark:bg-[#23272c] text-black dark:text-white`}>Role</th>
                      );
                    }
                    if (colKey === "userGroups") {
                      return (
                        <th key={colKey} className={`${cellPad} ${rowPad} text-left font-bold bg-white dark:bg-[#23272c] text-black dark:text-white`}>User groups</th>
                      );
                    }
                    if (colKey === "capabilities") {
                      return (
                        <th key={colKey} className={`${cellPad} ${rowPad} text-left font-bold bg-white dark:bg-[#23272c] text-black dark:text-white`}>Capabilities</th>
                      );
                    }
                    if (colKey === "extension") {
                      return (
                        <th key={colKey} className={`${cellPad} ${rowPad} text-left font-bold bg-white dark:bg-[#23272c] text-black dark:text-white`}>Primary extension</th>
                      );
                    }
                    return null;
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