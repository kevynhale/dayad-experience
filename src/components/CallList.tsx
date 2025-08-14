import React, { useState } from "react";
import { ArrowUpRight, ArrowDownLeft } from "lucide-react";

// Helper to get initials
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
  time: string; // e.g. "06:07 PM"
  from: string;
  to: string;
  unread: boolean;
  duration: string | null;
  date: Date;
};

// Generate random calls over the last 6 months
function randomCalls(): Call[] {
  const NAMES = [
    "Kevyn Hale", "Ava Smith", "Liam Johnson", "Olivia Brown", "Noah Lee",
    "Emma Wilson", "Mason Clark", "Sophia Lewis", "Lucas Walker", "Mia Hall"
  ];
  const TYPES: Array<Call["type"]> = ["missed", "outgoing", "incoming"];
  const now = new Date();
  const calls: Call[] = [];
  const count = Math.floor(15 + Math.random() * 16); // 15–30 calls

  for (let i = 0; i < count; i++) {
    // Random date in last 6 months
    const daysAgo = Math.floor(Math.random() * 180);
    const date = new Date(now);
    date.setDate(now.getDate() - daysAgo);
    date.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));
    const time = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    // Random name/type
    const name = NAMES[Math.floor(Math.random() * NAMES.length)];
    const type = TYPES[Math.floor(Math.random() * TYPES.length)];
    const from = type === "incoming" ? "(801) 900-4621" : "1022";
    const to = type === "incoming" ? "1022" : "(801) 900-4621";
    const unread = Math.random() < 0.3 && type === "missed"; // 30% of missed calls are unread
    let duration: string | null = null;
    if (type !== "missed") {
      const min = Math.floor(Math.random() * 5);
      const sec = Math.floor(Math.random() * 60);
      duration = `${min.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
    }
    calls.push({
      id: i + 1,
      name,
      type,
      time,
      from,
      to,
      unread,
      duration,
      date,
    });
  }

  // Sort by date descending (most recent first)
  calls.sort((a, b) => b.date.getTime() - a.date.getTime());
  return calls;
}

// Group calls by date label (Today, Yesterday, Month Day, Month Year)
function getDateLabel(date: Date, now: Date) {
  const d = new Date(date);
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const diff = Math.floor((today.getTime() - d.setHours(0, 0, 0, 0)) / (1000 * 60 * 60 * 24));
  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  if (today.getFullYear() === d.getFullYear()) {
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }
  return d.toLocaleDateString(undefined, { month: "short", year: "numeric" });
}

type CallListProps = {
  selectedId: number | null;
  onSelect: (call: Call | null) => void;
};

export function CallList({ selectedId, onSelect }: CallListProps) {
  const [calls, setCalls] = useState<Call[]>(() => randomCalls());
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  // Mark all as seen
  const unreadCount = calls.filter((c) => c.unread).length;
  function markAllAsSeen() {
    setCalls((prev) => prev.map((c) => ({ ...c, unread: false })));
  }

  // Handle selecting a call: mark as read if unread
  function handleSelect(call: Call) {
    if (call.unread) {
      setCalls((prev) =>
        prev.map((c) =>
          c.id === call.id ? { ...c, unread: false } : c
        )
      );
    }
    onSelect(selectedId === call.id ? null : call);
  }

  // Group calls by date label
  const now = new Date();
  const grouped: Record<string, Call[]> = {};
  for (const call of calls) {
    const label = getDateLabel(call.date, now);
    if (!grouped[label]) grouped[label] = [];
    grouped[label].push(call);
  }
  const dateLabels = Object.keys(grouped);

  return (
    <div className="flex flex-col h-full w-full" style={{ height: "100%" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-8 pt-6 pb-2 border-b border-gray-200 flex-shrink-0">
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
      <div
        className="flex-1 overflow-y-auto bg-white"
        style={{
          minHeight: 0,
          maxHeight: "100%",
        }}
      >
        <div className="px-0 py-0">
          {dateLabels.map((label) => (
            <div key={label}>
              <div className="text-sm text-gray-500 font-semibold px-8 pt-4 pb-2">{label}</div>
              <ul className="flex flex-col gap-0">
                {grouped[label].map((call) => {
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
                      onClick={() => handleSelect(call)}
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
                          {call.type === "incoming" && (
                            <span className="text-xs text-blue-700 font-semibold ml-2 flex items-center gap-1">
                              <ArrowDownLeft className="w-4 h-4 inline-block" />
                              Incoming call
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
          ))}
        </div>
      </div>
    </div>
  );
}