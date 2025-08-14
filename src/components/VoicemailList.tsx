import React, { useState } from "react";
import { MessageSquare } from "lucide-react";

// Helper to get initials
function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export type Voicemail = {
  id: number;
  name: string;
  from: string;
  to: string;
  time: string;
  date: Date;
  duration: string;
  unread: boolean;
};

// Generate random voicemails for the last 6 months
function randomVoicemails(): Voicemail[] {
  const NAMES = [
    "Kevyn Hale", "Ava Smith", "Liam Johnson", "Olivia Brown", "Noah Lee",
    "Emma Wilson", "Mason Clark", "Sophia Lewis", "Lucas Walker", "Mia Hall"
  ];
  const now = new Date();
  const voicemails: Voicemail[] = [];
  const count = Math.floor(10 + Math.random() * 10); // 10–20 voicemails

  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(Math.random() * 180);
    const date = new Date(now);
    date.setDate(now.getDate() - daysAgo);
    date.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));
    const time = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const name = NAMES[Math.floor(Math.random() * NAMES.length)];
    const from = "(801) 900-4621";
    const to = "1022";
    const duration = `00:${(Math.floor(Math.random() * 50) + 5).toString().padStart(2, "0")}`;
    const unread = Math.random() < 0.5 || i === 0; // first is always unread for demo

    voicemails.push({
      id: i + 1,
      name,
      from,
      to,
      time,
      date,
      duration,
      unread,
    });
  }

  // Sort by date descending
  voicemails.sort((a, b) => b.date.getTime() - a.date.getTime());
  return voicemails;
}

// Group by date label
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

type VoicemailListProps = {
  selectedId: number | null;
  onSelect: (voicemail: Voicemail | null) => void;
};

export function VoicemailList({ selectedId, onSelect }: VoicemailListProps) {
  const [voicemails, setVoicemails] = useState<Voicemail[]>(() => randomVoicemails());
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  // Mark all as read
  const unreadCount = voicemails.filter((v) => v.unread).length;
  function markAllAsRead() {
    setVoicemails((prev) => prev.map((v) => ({ ...v, unread: false })));
  }

  // Selecting a voicemail marks as read
  function handleSelect(vm: Voicemail) {
    if (vm.unread) {
      setVoicemails((prev) =>
        prev.map((v) =>
          v.id === vm.id ? { ...v, unread: false } : v
        )
      );
    }
    onSelect(selectedId === vm.id ? null : vm);
  }

  // Group by date
  const now = new Date();
  const grouped: Record<string, Voicemail[]> = {};
  for (const vm of voicemails) {
    const label = getDateLabel(vm.date, now);
    if (!grouped[label]) grouped[label] = [];
    grouped[label].push(vm);
  }
  const dateLabels = Object.keys(grouped);

  return (
    <div className="flex flex-col h-full w-full" style={{ height: "100%" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-8 pt-6 pb-2 border-b border-gray-200 flex-shrink-0">
        <h2 className="text-2xl font-bold">Voicemails</h2>
        <button
          className="text-sm text-gray-700 hover:underline flex items-center gap-1"
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
          style={{ opacity: unreadCount === 0 ? 0.5 : 1 }}
        >
          <span className="inline-block align-middle">✓</span>
          Mark all as read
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
                {grouped[label].map((vm) => {
                  const isSelected = selectedId === vm.id;
                  const isHovered = hoveredId === vm.id;
                  return (
                    <li
                      key={vm.id}
                      className={[
                        "flex items-center px-8 py-4 border-b border-gray-200 cursor-pointer transition",
                        isSelected
                          ? "bg-[#eaf4ef]"
                          : isHovered
                          ? "bg-gray-100"
                          : "bg-white",
                      ].join(" ")}
                      onMouseEnter={() => setHoveredId(vm.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => handleSelect(vm)}
                      tabIndex={0}
                      style={{
                        position: "relative",
                        minHeight: 72,
                      }}
                    >
                      {/* Blue dot for unread */}
                      {vm.unread && (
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
                        {getInitials(vm.name)}
                      </span>
                      {/* Main info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-base text-black">{vm.name}</span>
                          <span className="text-xs text-gray-700 font-semibold ml-2 flex items-center gap-1">
                            <MessageSquare className="w-4 h-4 inline-block" />
                            <span className="font-semibold">Voicemail</span>
                            <span className="ml-1 text-gray-500 font-normal">- {vm.duration}</span>
                          </span>
                        </div>
                        <div className="text-sm text-gray-500 mt-1">
                          {vm.from} <span className="mx-1">→</span> {vm.to}
                        </div>
                      </div>
                      {/* Time */}
                      <div className="ml-4 text-sm text-gray-700 font-medium min-w-[64px] text-right">
                        {vm.time}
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