import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Download,
  Filter,
  Plus,
  Users as UsersIcon,
  Trash2,
  MoreVertical,
  SlidersHorizontal,
  ArrowUp,
  ArrowDown,
  Minus,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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

// ...rest of the file unchanged...

// In the table rendering section, update the table and header row:
            <table className="w-full text-sm border-t border-gray-200 dark:border-[#23272c]">
              <thead>
                <tr className="border-b border-gray-200 dark:border-[#23272c]">
                  {columnOrder.map((colKey) => {
                    if (!visible[colKey]) return null;
                    if (colKey === "name") {
                      return (
                        <th key={colKey} className="py-3 px-4 text-left min-w-[180px] font-bold bg-white dark:bg-[#23272c] border-0">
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
                    if (colKey === "channels") {
                      return (
                        <th key={colKey} className="py-3 px-4 text-left min-w-[200px] font-bold bg-white dark:bg-[#23272c] border-0">Channels</th>
                      );
                    }
                    if (colKey === "team") {
                      return (
                        <th key={colKey} className="py-3 px-4 text-left min-w-[180px] font-bold bg-white dark:bg-[#23272c] border-0">Team</th>
                      );
                    }
                    return null;
                  })}
                </tr>
              </thead>
              {/* ...rest of the table unchanged... */}