import React, { useState } from "react";
import { ArrowUpRight, ArrowDownLeft } from "lucide-react";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export type Call = {
  id: number;
  name: string;
  type: "missed" | "outgoing" | "incoming";
  time: string;
  from: string;
  to: string;
  unread: boolean;
  duration: string | null;
};

const CALLS: Call[] = [
  {
    id: 1,
    name: "Kevyn Hale",
    type: "missed",
    time: "06:07 PM",
    from: "(801) 900-4621",
    to: "1022",
    unread: true,
    duration: null,
  },
  {
    id: 2,
    name: "Kevyn Hale",
    type: "outgoing",
    time: "06:05 PM",
    from: "1022",
    to: "(801) 900-4621",
    unread: false,
    duration: "00:07",
  },
  {
    id: 3,
    name: "Kevyn Hale",
    type: "outgoing",
    time: "06:01 PM",
    from: "1022",
    to: "(801) 900-4621",
    unread: false,
    duration: "00:05",
  },
];

type CallListProps = {
  selectedId: number | null;
  onSelect: (call: Call | null) => void;
};

export function CallList({ selectedId, onSelect }: CallListProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [calls, setCalls] = useState(CALLS);

  const unreadCount = calls.filter((c) => c.unread).length;

  function markAllAsSeen() {
    setCalls((prev) => prev.map((c) => ({ ...c, unread: false })));
  }

  return (
    <div className="flex flex-col h-full w-full">
      {/* Header */}
      <div className="flex items-center justify-between px-8 pt-6 pb-2 border-b border-gray-200">
        <h2 className="text-2xl font-bold">Calls</h2>
        <button
          className="text-sm text-gray-700 hover:underline flex items-center gap-1"
          onClick={markAllAsSeen}
          disabled={unreadCount === 0}
          style={{ opacity: unreadCount === 0 ? 0.5 : 1 }}
        >
          <span className="inline-block align-middle">✓</span>
          Mark all as seen
        </button>
      </div>
      {/* List */}
      <div className="flex-1 overflow-y-auto bg-white">
        <div className="px-0 py-0">
          <div className="text-sm text-gray-500 font-semibold px-8 pt-4 pb-2">Today</div>
          <ul className="flex flex-col gap-0">
            {calls.map((call) => {
              const isSelected = selectedId === call.id;
              const isHovered = hoveredId === call.id;
              return (
                <li
                  key={call.id}
                  className={[
                    "flex items-center px-8 py-4 border-b border-gray-200 cursor-pointer transition",
                    isSelected
                      ? "bg-[#eaf4ef]"
                      : isHovered
                      ? "bg-gray-100"
                      : "bg-white",
                  ].join(" ")}
                  onMouseEnter={() => setHoveredId(call.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => onSelect(isSelected ? null : call)}
                  tabIndex={0}
                  style={{
                    position: "relative",
                    minHeight: 72,
                  }}
                >
                  {/* Blue dot for unread */}
                  {call.unread && (
                    <span
                      className="absolute left-2 top-1/2 -translate-y-1/2"
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        background: "#2563eb",
                        display: "inline-block",
                      }}
                    />
                  )}
                  {/* Avatar */}
                  <span
                    className="flex items-center justify-center rounded-full font-bold text-white mr-4"
                    style={{
                      width: 40,
                      height: 40,
                      background: "#357a4b",
                      fontSize: 18,
                      fontFamily: "sans-serif",
                      userSelect: "none",
                    }}
                  >
                    {getInitials(call.name)}
                  </span>
                  {/* Main info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-base text-black">{call.name}</span>
                      {call.type === "missed" && (
                        <span className="text-xs text-red-600 font-semibold ml-2">
                          <span className="align-middle">↷</span> Missed call
                        </span>
                      )}
                      {call.type === "outgoing" && (
                        <span className="text-xs text-gray-700 font-semibold ml-2 flex items-center gap-1">
                          <ArrowUpRight className="w-4 h-4 inline-block" />
                          Outgoing call
                          {call.duration && (
                            <span className="ml-1 text-gray-500 font-normal">- {call.duration}</span>
                          )}
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-gray-500 mt-1">
                      {call.from} <span className="mx-1">→</span> {call.to}
                    </div>
                  </div>
                  {/* Time */}
                  <div className="ml-4 text-sm text-gray-700 font-medium min-w-[64px] text-right">
                    {call.time}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}