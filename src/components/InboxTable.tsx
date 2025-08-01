import React, { useState, useRef, useLayoutEffect } from "react";
import { Button } from "@/components/ui/button";
import { Plus, ArrowUp, ArrowDown, Users, MoreVertical } from "lucide-react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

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
  channels: ChannelType[]; // can be empty
  team: TeamMember[];
};

const CHANNEL_ICONS: Record<string, React.ReactNode> = {
  facebook: (
    <svg width="18" height="18" viewBox="0 0 18 18" className="inline mr-2" fill="none">
      <circle cx="9" cy="9" r="9" fill="#1877F2"/>
      <path d="M12.5 9.75H10.75V15H8.25V9.75H7V7.5H8.25V6.5C8.25 5.25736 9.25736 4.25 10.5 4.25H12.5V6.5H10.75V7.5H12.5V9.75Z" fill="white"/>
    </svg>
  ),
  instagram: (
    <svg width="18" height="18" viewBox="0 0 18 18" className="inline mr-2" fill="none">
      <rect width="18" height="18" rx="4" fill="#E1306C"/>
      <circle cx="9" cy="9" r="3" stroke="white" strokeWidth="1.5"/>
      <circle cx="13" cy="5" r="1" fill="white"/>
    </svg>
  ),
  phone: (
    <svg width="18" height="18" viewBox="0 0 18 18" className="inline mr-2" fill="none">
      <rect width="18" height="18" rx="4" fill="#222"/>
      <path d="M5 6.5C5 10.09 7.91 13 11.5 13H13V11.5C13 11.22 12.78 11 12.5 11H11.5C10.12 11 9 9.88 9 8.5V7.5C9 7.22 8.78 7 8.5 7H7C6.72 7 6.5 6.78 6.5 6.5V5H5V6.5Z" fill="white"/>
    </svg>
  ),
  queue: (
    <svg width="18" height="18" viewBox="0 0 18 18" className="inline mr-2" fill="none">
      <rect width="18" height="18" rx="4" fill="#222"/>
      <path d="M5 7h8v1H5V7zm0 3h8v1H5v-1z" fill="white"/>
    </svg>
  ),
};

const TEAM_COLORS = [
  "bg-[#8e44ad]", // purple
  "bg-[#2980b9]", // blue
  "bg-[#16a085]", // teal
  "bg-[#e67e22]", // orange
  "bg-[#c0392b]", // red
  "bg-[#2d3436]", // dark
  "bg-[#f39c12]", // yellow
  "bg-[#27ae60]", // green
  "bg-[#d35400]", // brown
  "bg-[#34495e]", // navy
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// Demo data
export const INBOXES: Inbox[] = [
  {
    id: 1,
    name: "Location",
    channels: [{ type: "phone", label: "+1 385 300 2743" }],
    team: [{ name: "Alice Martin", initials: "AM", color: TEAM_COLORS[0] }],
  },
  {
    id: 2,
    name: "Lorena test",
    channels: [],
    team: [{ name: "Rosa Cruz", initials: "RC", color: TEAM_COLORS[1] }],
  },
  {
    id: 3,
    name: "Martin Chat",
    channels: [],
    team: [{ name: "Martin Miller", initials: "MM", color: TEAM_COLORS[3] }],
  },
  {
    id: 4,
    name: "Martin testfest",
    channels: [],
    team: [
      { name: "Martin Miller", initials: "MM", color: TEAM_COLORS[3] },
      { name: "Sam Doe", initials: "SD", color: TEAM_COLORS[2] },
    ],
  },
  {
    id: 5,
    name: "Michel's",
    channels: [],
    team: [{ name: "Michel P.", initials: "MP", color: TEAM_COLORS[4] }],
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
      { name: "Alice N.", initials: "AN", color: TEAM_COLORS[2] },
      { name: "Nina R.", initials: "NR", color: TEAM_COLORS[0] },
      { name: "Rosa S.", initials: "RS", color: TEAM_COLORS[4] },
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
      { name: "Paul G.", initials: "PG", color: TEAM_COLORS[5] },
      { name: "Phil W.", initials: "PW", color: TEAM_COLORS[1] },
      { name: "Wendy B.", initials: "WB", color: TEAM_COLORS[6] },
      { name: "Extra 1", initials: "E1", color: TEAM_COLORS[7] },
      { name: "Extra 2", initials: "E2", color: TEAM_COLORS[8] },
      { name: "Extra 3", initials: "E3", color: TEAM_COLORS[9] },
      { name: "Extra 4", initials: "E4", color: TEAM_COLORS[0] },
      { name: "Extra 5", initials: "E5", color: TEAM_COLORS[1] },
      { name: "Extra 6", initials: "E6", color: TEAM_COLORS[2] },
      { name: "Extra 7", initials: "E7", color: TEAM_COLORS[3] },
      { name: "Extra 8", initials: "E8", color: TEAM_COLORS[4] },
      { name: "Extra 9", initials: "E9", color: TEAM_COLORS[5] },
      { name: "Extra 10", initials: "E10", color: TEAM_COLORS[6] },
      { name: "Extra 11", initials: "E11", color: TEAM_COLORS[7] },
      { name: "Extra 12", initials: "E12", color: TEAM_COLORS[8] },
      { name: "Extra 13", initials: "E13", color: TEAM_COLORS[9] },
      { name: "Extra 14", initials: "E14", color: TEAM_COLORS[0] },
      { name: "Extra 15", initials: "E15", color: TEAM_COLORS[1] },
      { name: "Extra 16", initials: "E16", color: TEAM_COLORS[2] },
      { name: "Extra 17", initials: "E17", color: TEAM_COLORS[3] },
      { name: "Extra 18", initials: "E18", color: TEAM_COLORS[4] },
      { name: "Extra 19", initials: "E19", color: TEAM_COLORS[5] },
      { name: "Extra 20", initials: "E20", color: TEAM_COLORS[6] },
      { name: "Extra 21", initials: "E21", color: TEAM_COLORS[7] },
      { name: "Extra 22", initials: "E22", color: TEAM_COLORS[8] },
      { name: "Extra 23", initials: "E23", color: TEAM_COLORS[9] },
    ],
  },
  {
    id: 9,
    name: "patate",
    channels: [],
    team: [{ name: "Rex E.", initials: "RE", color: TEAM_COLORS[8] }],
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
};

export function InboxTable({ inboxes }: InboxTableProps) {
  const [search, setSearch] = useState("");
  const [nameSort, setNameSort] = useState<"asc" | "desc">("asc");
  const [popoverOpen, setPopoverOpen] = useState<number | null>(null);

  // Filter and sort
  const filtered = inboxes.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );
  const sorted = [...filtered].sort((a, b) => {
    if (a.name === b.name) return 0;
    if (nameSort === "asc") return a.name.localeCompare(b.name);
    return b.name.localeCompare(a.name);
  });

  // Table row/column padding
  const rowPad = "py-4";
  const cellPad = "px-6";

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
        <h1 className="text-3xl font-bold text-black dark:text-white">Inboxes</h1>
        <Button className="bg-white border border-blue-200 text-[#316be8] hover:bg-blue-50 px-4 py-2 rounded flex items-center gap-2 font-semibold" size="sm">
          <Plus className="w-5 h-5" />
          Create an inbox
        </Button>
      </div>
      <div className="flex items-center mb-4">
        <div className="relative w-64">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"/>
            </svg>
          </span>
          <input
            className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-gray-100 border-0 shadow-none"
            placeholder="Search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            type="text"
            aria-label="Search"
          />
        </div>
      </div>
      <div className="flex-1 min-h-0 w-full overflow-x-auto">
        <table className="w-full text-base bg-white border border-gray-200 rounded-xl overflow-hidden" style={{ minWidth: 600 }}>
          <thead>
            <tr className="border-b border-gray-200">
              <th className={`${cellPad} ${rowPad} text-left font-semibold bg-gray-50`}>
                <button
                  type="button"
                  onClick={() => setNameSort((prev) => (prev === "asc" ? "desc" : "asc"))}
                  className="flex items-center gap-1 px-3 py-1 rounded bg-white border border-gray-200 font-semibold text-black hover:bg-blue-50 focus:bg-blue-50 transition"
                  style={{ minWidth: 120 }}
                >
                  Name
                  {nameSort === "asc" ? (
                    <ArrowUp className="w-4 h-4 text-gray-500" />
                  ) : (
                    <ArrowDown className="w-4 h-4 text-gray-500" />
                  )}
                </button>
              </th>
              <th className={`${cellPad} ${rowPad} text-left font-semibold bg-gray-50`}>Channels</th>
              <th className={`${cellPad} ${rowPad} text-left font-semibold bg-gray-50`}>Team</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((inbox) => (
              <tr key={inbox.id} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50">
                {/* Name */}
                <td className={`${cellPad} ${rowPad} font-medium text-black`}>
                  {inbox.name}
                </td>
                {/* Channels */}
                <td className={`${cellPad} ${rowPad}`}>
                  {inbox.channels.length === 0 ? (
                    <span className="text-gray-700">—</span>
                  ) : inbox.channels.length === 1 ? (
                    <span className="text-black">
                      {inbox.channels[0].label}
                    </span>
                  ) : (
                    <Popover open={popoverOpen === inbox.id} onOpenChange={open => setPopoverOpen(open ? inbox.id : null)}>
                      <PopoverTrigger asChild>
                        <button
                          className="text-black font-medium underline underline-offset-2 hover:text-[#316be8] focus:text-[#316be8] transition"
                          type="button"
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
                  )}
                </td>
                {/* Team */}
                <td className={`${cellPad} ${rowPad}`}>
                  {inbox.team.length === 0 ? (
                    <span className="text-gray-700">—</span>
                  ) : (
                    <div className="flex items-center gap-1">
                      {inbox.team.slice(0, 3).map((member, idx) => (
                        <Avatar key={idx} className={`w-8 h-8 ${member.color}`}>
                          <AvatarFallback className="text-white font-bold text-base" style={{ background: "transparent" }}>
                            {member.initials}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                      {inbox.team.length > 3 && (
                        <span className="ml-1 text-xs font-semibold bg-gray-900 text-white rounded-full px-2 py-1">
                          +{inbox.team.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {sorted.length === 0 && (
              <tr>
                <td colSpan={3} className="text-center py-8 text-gray-400">
                  No inboxes found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}