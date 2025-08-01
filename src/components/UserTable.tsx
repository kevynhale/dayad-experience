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

function UserTable({
  users,
  sideNavExpanded = true,
  onOpenTablePanel,
  onRowClick,
  hideTitle = false,
  hideAddButton = false,
}: UserTableProps) {
  // ... (state and logic remain unchanged)

  // --- CLEANED UP ICON GROUP FOR DEFAULT BAR ---
  // ... (defaultBar and selectionBar remain unchanged)

  // Determine padding classes for the main table container
  // Match User Groups: px-6 pt-8 pb-6 (horizontal and vertical)
  // Only apply when on Users page (hideTitle === false)
  const mainContainerPadding = !hideTitle ? "px-6 pt-8 pb-6" : "";

  return (
    <div className="flex flex-row h-full w-full items-stretch relative min-w-0">
      <div className="relative flex-1 min-w-0 h-full">
        <div
          className={`flex flex-col min-h-0 min-w-0 h-full transition-all duration-300 ease-in-out relative ${mainContainerPadding}`}
        >
          <div
            ref={headerRef}
            className={`flex flex-col gap-0 ${!hideTitle ? "" : "px-6"} pt-2 pb-2 bg-transparent z-10`}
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
          <div className="flex flex-col flex-1 min-h-0 min-w-0">
            <div
              className="flex-1 min-h-0 rounded overflow-x-auto w-full max-w-full min-w-0 bg-white dark:bg-[#23272c]"
              style={{
                transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
              }}
            >
              <table className="w-full text-sm" style={{ minWidth: 900 }}>
                {/* ... table head and body unchanged ... */}
                <thead>
                  <tr className="border-t border-b border-gray-200 dark:border-[#23272c]">
                    {orderedColumns.map((colKey) => {
                      if (!visible[colKey]) return null;
                      if (colKey === "name") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[180px] font-bold bg-white dark:bg-[#23272c]`}>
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
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[200px] font-bold bg-white dark:bg-[#23272c]`}>Email</th>
                        );
                      }
                      if (colKey === "status") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[120px] font-bold bg-white dark:bg-[#23272c]`}>
                            <div className="flex items-center gap-1">
                              <span className="font-bold">Status</span>
                              <Info className="w-4 h-4 text-gray-900 dark:text-gray-200" />
                            </div>
                          </th>
                        );
                      }
                      if (colKey === "role") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[180px] font-bold bg-white dark:bg-[#23272c]`}>Role</th>
                        );
                      }
                      if (colKey === "userGroups") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[160px] font-bold bg-white dark:bg-[#23272c]`}>User groups</th>
                        );
                      }
                      if (colKey === "capabilities") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[160px] font-bold bg-white dark:bg-[#23272c]`}>Capabilities</th>
                        );
                      }
                      if (colKey === "extension") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[120px] font-bold bg-white dark:bg-[#23272c]`}>Primary extension</th>
                        );
                      }
                      return null;
                    })}
                  </tr>
                </thead>
                <tbody>
                  {paged.map((user) => {
                    // ... table rows unchanged ...
                    const clickable = typeof onRowClick === "function";
                    return (
                      <tr
                        key={user.id}
                        className={
                          "border-b border-gray-100 dark:border-[#23272c] hover:bg-gray-50 dark:hover:bg-[#23272c]" +
                          (clickable ? " cursor-pointer transition" : "")
                        }
                        onClick={clickable ? () => onRowClick(user) : undefined}
                        tabIndex={clickable ? 0 : undefined}
                        style={clickable ? { userSelect: "none" } : undefined}
                      >
                        {orderedColumns.map((colKey) => {
                          if (!visible[colKey]) return null;
                          if (colKey === "name") {
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                <div className="flex items-center gap-2">
                                  <SquareCheckbox
                                    checked={selected.includes(user.id)}
                                    onCheckedChange={() => toggleSelect(user.id)}
                                    aria-label={`Select ${user.name}`}
                                    className="w-4 h-4"
                                    iconClassName="w-3 h-3"
                                    onClick={e => e.stopPropagation()}
                                  />
                                  <div className="flex items-center gap-3">
                                    <Avatar className="w-8 h-8">
                                      {user.avatar ? (
                                        <AvatarImage src={user.avatar} alt={user.name} />
                                      ) : (
                                        <AvatarFallback>
                                          {user.name
                                            .split(" ")
                                            .map((n) => n[0])
                                            .join("")
                                            .slice(0, 2)
                                            .toUpperCase()}
                                        </AvatarFallback>
                                      )}
                                    </Avatar>
                                    <span className="font-medium text-black dark:text-white">{user.name}</span>
                                  </div>
                                </div>
                              </td>
                            );
                          }
                          if (colKey === "email") {
                            return <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>{user.email}</td>;
                          }
                          if (colKey === "status") {
                            const style = STATUS_STYLES[user.status] || { bg: "#f5f6f7" };
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                <div className="flex items-center gap-2 whitespace-nowrap">
                                  <span
                                    className="rounded-full font-medium text-xs"
                                    style={{
                                      background: style.bg,
                                      color: "#222",
                                      padding: "4px 16px",
                                      display: "inline-block",
                                      minWidth: 0,
                                      border: "none",
                                      letterSpacing: 0,
                                      lineHeight: "20px",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    {user.status}
                                  </span>
                                  {user.status === "Invite sent" && (
                                    <button
                                      type="button"
                                      className="ml-1 p-0.5"
                                      aria-label="Resend invitation"
                                      style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        background: "none",
                                        border: "none",
                                        cursor: "pointer",
                                        verticalAlign: "middle",
                                      }}
                                      onClick={e => e.stopPropagation()}
                                    >
                                      <RefreshCw
                                        className="w-4 h-4"
                                        style={{
                                          color: "#316be8",
                                          marginLeft: 0,
                                          marginRight: 0,
                                          verticalAlign: "middle",
                                        }}
                                      />
                                    </button>
                                  )}
                                </div>
                              </td>
                            );
                          }
                          if (colKey === "role") {
                            return <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>{user.role}</td>;
                          }
                          if (colKey === "userGroups") {
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                {user.userGroups.length > 0 ? (
                                  <div className="flex flex-wrap gap-1">
                                    {user.userGroups.map((g) => (
                                      <Badge key={g} variant="secondary" className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-normal">
                                        {g}
                                      </Badge>
                                    ))}
                                  </div>
                                ) : (
                                  "-"
                                )}
                              </td>
                            );
                          }
                          if (colKey === "capabilities") {
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                <div className="flex gap-2">
                                  {user.capabilities.length > 0
                                    ? user.capabilities.map((c) => (
                                        <span key={c}>{CAPABILITY_ICONS[c]}</span>
                                      ))
                                    : "-"}
                                </div>
                              </td>
                            );
                          }
                          if (colKey === "extension") {
                            return <td key={colKey} className={`${cellPad} ${rowPad} text-black dark:text-white`}>{user.extension || "-"}</td>;
                          }
                          return null;
                        })}
                      </tr>
                    );
                  })}
                  {paged.length === 0 && (
                    <tr>
                      <td colSpan={orderedColumns.length} className="text-center py-8 text-gray-400 dark:text-gray-500">
                        No users found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            {/* Sticky Pagination changed to absolute */}
            <div className="absolute bottom-0 left-0 right-0 bg-white dark:bg-[#23272c] border-t border-gray-200 dark:border-[#23272c] z-10 flex items-center justify-between mt-2 flex-wrap gap-2 px-0 py-3">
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
        </div>
      </div>
    </div>
  );
}

export { UserTable };
export default UserTable;