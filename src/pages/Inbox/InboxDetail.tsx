import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { INBOXES } from "@/components/InboxTable";
import { ChevronLeft } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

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

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function InboxDetail() {
  const { id } = useParams<{ id: string }>();
  const inboxId = Number(id);
  const inbox = INBOXES.find((i) => i.id === inboxId);
  const navigate = useNavigate();

  if (!inbox) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <div className="text-lg text-gray-500 mb-2">Inbox not found.</div>
        <Button variant="outline" onClick={() => navigate("/inbox/inboxes")}>Back to Inboxes</Button>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-3xl mx-auto w-full">
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-500 mb-4 gap-2">
        <Link to="/inbox/inboxes" className="hover:underline text-blue-600">Inboxes</Link>
        <span>/</span>
        <span className="text-black">{inbox.name}</span>
        <button
          className="ml-2 p-1 rounded"
          aria-label="Back"
          onClick={() => navigate("/inbox/inboxes")}
          style={{ color: "#2563eb", background: "transparent" }}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      </div>
      {/* Header */}
      <div className="flex items-center gap-6 mb-6">
        <div className="flex items-center justify-center rounded-full font-bold text-white text-3xl"
          style={{
            width: 64,
            height: 64,
            background: "#316be8",
            fontSize: 28,
            fontFamily: "sans-serif",
            userSelect: "none",
          }}
        >
          {getInitials(inbox.name)}
        </div>
        <div>
          <h1 className="text-3xl font-bold text-black">{inbox.name}</h1>
          <div className="text-base text-gray-500">
            {inbox.channels.length} channel{inbox.channels.length !== 1 ? "s" : ""} · {inbox.team.length} team member{inbox.team.length !== 1 ? "s" : ""}
          </div>
        </div>
        <div className="flex-1" />
        <Button variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50 px-4 py-2 text-base font-medium">
          Edit inbox
        </Button>
      </div>
      {/* Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Channels */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col">
          <div className="font-semibold text-lg mb-4">Channels</div>
          {inbox.channels.length === 0 ? (
            <div className="text-gray-400 text-base">No channels configured.</div>
          ) : (
            <ul className="space-y-3">
              {inbox.channels.map((ch, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span>{CHANNEL_ICONS[ch.type]}</span>
                  <span className="font-medium text-black">{ch.label}</span>
                  {ch.extra && (
                    <span className="ml-2 text-gray-500 text-sm">{ch.extra}</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
        {/* Team */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col">
          <div className="font-semibold text-lg mb-4">Team members</div>
          {inbox.team.length === 0 ? (
            <div className="text-gray-400 text-base">No team members assigned.</div>
          ) : (
            <ul className="space-y-3">
              {inbox.team.map((member, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <Avatar className="w-9 h-9">
                    <AvatarFallback style={{ background: member.color, color: "#fff", fontWeight: 700, fontSize: 16 }}>
                      {member.initials}
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium text-black">{member.name}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}