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

const PAGE_SIZE_OPTIONS = [25, 50, 100];
const PANEL_WIDTH = 340;

type ChannelType = {
  type: "facebook" | "instagram" | "phone" | "queue";
  label: string;
  value?: string;
  extra?: string;
};

type TeamMember = {
  name: string;
  initials: string;
  color: string;
};

type Inbox = {
  id: number;
  name: string;
  channels: ChannelType[];
  team: TeamMember[];
};

export const INBOXES: Inbox[] = [
  // ... unchanged ...
  {
    id: 1,
    name: "Location",
    channels: [{ type: "phone", label: "+1 385 300 2743" }],
    team: [{ name: "Alice Martin", initials: "AM", color: "#6b6712" }],
  },
  {
    id: 2,
    name: "Lorena test",
    channels: [],
    team: [{ name: "Rosa Cruz", initials: "RC", color: "#16597f" }],
  },
  {
    id: 3,
    name: "Martin Chat",
    channels: [],
    team: [{ name: "Martin Miller", initials: "MM", color: "#a44d0c" }],
  },
  {
    id: 4,
    name: "Martin testfest",
    channels: [],
    team: [
      { name: "Martin Miller", initials: "MM", color: "#a44d0c" },
      { name: "Sam Doe", initials: "SD", color: "#16597f" },
    ],
  },
  {
    id: 5,
    name: "Michel's",
    channels: [],
    team: [{ name: "Michel P.", initials: "MP", color: "#2d3436" }],
  },
  {
    id: 6,
    name: "My TalkTalk Inbox",
    channels: [],
    team: [],
  },
  {
    id: 7,
    name: "nnn",
    channels: [{ type: "phone", label: "+1 385 243 0908" }],
    team: [
      { name: "Alice N.", initials: "AN", color: "#a44d0c" },
      { name: "Nina R.", initials: "NR", color: "#6b6712" },
      { name: "Rosa S.", initials: "RS", color: "#f39c12" },
    ],
  },
  {
    id: 8,
    name: "Omnichannel Inbox",
    channels: [
      { type: "facebook", label: "Inbox test" },
      { type: "instagram", label: "Inbox test" },
      { type: "phone", label: "+13853900710" },
      { type: "queue", label: "Call Queue Dial Plan 1 385 300 2678", extra: "+1 385 300 2678" },
    ],
    team: [
      { name: "Paul G.", initials: "PG", color: "#6b6712" },
      { name: "Phil W.", initials: "PW", color: "#16597f" },
      { name: "Wendy B.", initials: "WB", color: "#a44d0c" },
      { name: "Extra 1", initials: "E1", color: "#2d3436" },
      { name: "Extra 2", initials: "E2", color: "#f39c12" },
      { name: "Extra 3", initials: "E3", color: "#27ae60" },
      { name: "Extra 4", initials: "E4", color: "#d35400" },
      { name: "Extra 5", initials: "E5", color: "#34495e" },
    ],
  },
  {
    id: 9,
    name: "patate",
    channels: [],
    team: [{ name: "Rex E.", initials: "RE", color: "#f39c12" }],
  },
  {
    id: 10,
    name: "PL's chat queue",
    channels: [],
    team: [],
  },
];

type InboxTableProps = {
  inboxes: Inbox[];
  onOpenTablePanel?: (props: any) => void;
  visible?: Record<string, boolean>;
  density?: "comfortable" | "compact";
  columnOrder?: string[];
  setVisible?: (v: any) => void;
  setDensity?: (d: any) => void;
  setColumnOrder?: (o: any) => void;
  rightPanelOpen?: boolean;
  onRowClick?: (inbox: Inbox) => void;
};

const DEFAULT_VISIBLE = {
  name: true,
  channels: true,
  team: true,
};
const DEFAULT_ORDER = ["name", "channels", "team"] as const;

const FILTER_OPTIONS = [
  { label: "Channel type", value: "channelType" },
  { label: "Team member", value: "teamMember" },
];

const MORE_MENU_ITEMS = [
  "Change settings",
  "Add team members",
  "Remove from inbox",
  "Delete inbox",
];

// ... OverlappingTeamAvatars unchanged ...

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
  // ... state and logic unchanged ...

  // ... rest of the code unchanged ...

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
          <div className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-transparent z-10" style={{ maxWidth: "100vw" }}>
            <div className="flex items-center justify-between mb-4 gap-4 flex-wrap max-w-full">
              <h1 className="text-3xl font-bold text-black dark:text-white">Inboxes</h1>
              <Button className="bg-black dark:bg-[#181c20] text-white hover:bg-gray-900 dark:hover:bg-[#23272c] flex items-center gap-2 px-4 py-2 rounded" size="sm">
                <Plus className="w-5 h-5 mr-1" />
                Create an inbox
              </Button>
            </div>
            {/* ... topBar ... */}
          </div>
          <div className="flex flex-col flex-1 min-h-0 px-6 pb-6 min-w-0">
            <div
              className="flex-1 min-h-0 rounded overflow-x-auto w-full max-w-full min-w-0 bg-white dark:bg-[#23272c]"
              style={{
                transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
              }}
            >
              <table className="w-full text-sm" style={{ minWidth: 700 }}>
                <thead>
                  <tr className="border-t border-b border-gray-200 dark:border-[#23272c]">
                    {columnOrder.map((colKey) => {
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
                      if (colKey === "channels") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[200px] font-bold bg-white dark:bg-[#23272c]`}>Channels</th>
                        );
                      }
                      if (colKey === "team") {
                        return (
                          <th key={colKey} className={`${cellPad} ${rowPad} text-left min-w-[180px] font-bold bg-white dark:bg-[#23272c]`}>Team</th>
                        );
                      }
                      return null;
                    })}
                  </tr>
                </thead>
                <tbody>
                  {paged.map((inbox) => (
                    <tr
                      key={inbox.id}
                      className="border-b border-gray-100 dark:border-[#23272c] hover:bg-gray-50 dark:hover:bg-[#23272c] cursor-pointer"
                      onClick={() => onRowClick && onRowClick(inbox)}
                    >
                      {columnOrder.map((colKey) => {
                        if (!visible[colKey]) return null;
                        if (colKey === "name") {
                          return (
                            <td key={colKey} className={`${cellPad} ${rowPad}`}>
                              <div className="flex items-center gap-2">
                                <SquareCheckbox
                                  checked={selected.includes(inbox.id)}
                                  onCheckedChange={() => toggleSelect(inbox.id)}
                                  aria-label={`Select ${inbox.name}`}
                                  className="w-4 h-4"
                                  iconClassName="w-3 h-3"
                                />
                                <span className="font-medium text-black dark:text-white">{inbox.name}</span>
                              </div>
                            </td>
                          );
                        }
                        if (colKey === "channels") {
                          if (inbox.channels.length === 0) {
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                <span className="text-gray-700 dark:text-gray-300">—</span>
                              </td>
                            );
                          }
                          if (inbox.channels.length === 1) {
                            return (
                              <td key={colKey} className={`${cellPad} ${rowPad}`}>
                                <span className="text-black dark:text-white">
                                  {inbox.channels[0].label}
                                </span>
                              </td>
                            );
                          }
                          return (
                            <td key={colKey} className={`${cellPad} ${rowPad}`}>
                              <div
                                onMouseEnter={() => setHoveredPopover(inbox.id)}
                                onMouseLeave={() => setHoveredPopover(null)}
                                className="inline-block"
                              >
                                <Popover open={hoveredPopover === inbox.id}>
                                  <PopoverTrigger asChild>
                                    <button
                                      className="text-black dark:text-white font-medium underline underline-offset-2 hover:text-[#316be8] focus:text-[#316be8] transition"
                                      type="button"
                                      tabIndex={0}
                                    >
                                      {inbox.channels.length} channels
                                    </button>
                                  </PopoverTrigger>
                                  <PopoverContent align="start" className="w-80 p-0">
                                    <div className="p-3">
                                      {inbox.channels.map((ch, idx) => (
                                        <div key={idx} className="flex items-center gap-2 py-1">
                                          <span>
                                            {CHANNEL_ICONS[ch.type] || null}
                                          </span>
                                          <span className="font-medium text-black">{ch.label}</span>
                                          {ch.extra && (
                                            <span className="ml-2 text-gray-500 text-sm">{ch.extra}</span>
                                          )}
                                        </div>
                                      ))}
                                    </div>
                                  </PopoverContent>
                                </Popover>
                              </div>
                            </td>
                          );
                        }
                        if (colKey === "team") {
                          return (
                            <td key={colKey} className={`${cellPad} ${rowPad}`}>
                              {inbox.team.length === 0 ? (
                                <span className="text-gray-700 dark:text-gray-300">—</span>
                              ) : (
                                <OverlappingTeamAvatars team={inbox.team} />
                              )}
                            </td>
                          );
                        }
                        return null;
                      })}
                    </tr>
                  ))}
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
            {/* ... pagination ... */}
          </div>
        </div>
      </div>
    </div>
  );
}