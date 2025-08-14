import React, { useState } from "react";
import {
  X, Star, Phone, User, Globe, Mail, Edit2, ChevronDown, ChevronUp, MessageSquare, MoreHorizontal, MessageCircle, PhoneCall, MoreVertical
} from "lucide-react";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

type Call = {
  id: number;
  name: string;
  type: "missed" | "outgoing" | "incoming";
  time: string;
  from: string;
  to: string;
  unread: boolean;
  duration: string | null;
  date: Date;
};

type Props = {
  call?: Call | null;
  onClose?: () => void;
};

export function CallDetailsPanel({ call, onClose }: Props) {
  // Collapsible sections
  const [callOpen, setCallOpen] = useState(true);
  const [infoOpen, setInfoOpen] = useState(true);

  // Unselected state
  if (!call) {
    return (
      <div className="flex flex-col items-center justify-center h-full w-full px-6">
        <svg width="56" height="56" fill="none" viewBox="0 0 56 56" className="mb-6">
          <g>
            <rect width="56" height="56" rx="28" fill="#F3F4F6"/>
            <path d="M36 32v-8a8 8 0 10-16 0v8a8 8 0 0016 0z" stroke="#9CA3AF" strokeWidth="2"/>
            <path d="M28 36v2" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round"/>
          </g>
        </svg>
        <div className="text-lg font-semibold text-gray-900 mb-2">Nothing selected</div>
        <div className="text-base text-gray-500 text-center">Select a call from the list for more options.</div>
      </div>
    );
  }

  // Demo: fake contact info
  const contact = {
    name: call.name,
    title: "Dev",
    company: "GoTo",
    website: "http://goto.com",
    phone: "8019004621",
    email: "kevyn.hale@goto.com",
    notes: "",
    avatar: "",
    shared: true,
    favoriteIceCream: "--",
  };

  // Call type badge
  let callTypeLabel = "Call";
  let callTypeColor = "bg-gray-100 text-gray-700";
  let callTypeIcon = <Phone className="w-4 h-4" />;
  if (call.type === "missed") {
    callTypeLabel = "Missed call";
    callTypeColor = "bg-[#e53935] text-white";
    callTypeIcon = (
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
        <rect width="18" height="18" rx="9" fill="#e53935"/>
        <path d="M8 8l8 8M16 8l-8 8" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    );
  } else if (call.type === "outgoing") {
    callTypeLabel = "Outgoing call";
    callTypeColor = "bg-green-100 text-green-700";
    callTypeIcon = <PhoneCall className="w-4 h-4 text-green-700" />;
  } else if (call.type === "incoming") {
    callTypeLabel = "Incoming call";
    callTypeColor = "bg-blue-100 text-blue-700";
    callTypeIcon = <PhoneCall className="w-4 h-4 text-blue-700" />;
  }

  // Date/time
  const dateStr = call.date
    ? call.date.toLocaleString(undefined, { month: "long", day: "numeric" })
    : "August 13";
  const timeStr = call.time || "";

  return (
    <div className="flex flex-col h-full w-full bg-white overflow-y-auto" style={{ minHeight: 0 }}>
      <div className="flex flex-col items-center px-6 pt-6 pb-2 relative">
        {/* Close button */}
        <button
          className="absolute right-2 top-2 p-1 rounded hover:bg-gray-100"
          aria-label="Close"
          onClick={onClose}
        >
          <X className="w-5 h-5 text-gray-700" />
        </button>
        {/* Avatar */}
        <span
          className="flex items-center justify-center rounded-full font-bold text-gray-700 bg-gray-200 mb-2"
          style={{
            width: 64,
            height: 64,
            fontSize: 28,
            fontFamily: "sans-serif",
            userSelect: "none",
          }}
        >
          {getInitials(contact.name)}
        </span>
        {/* Name, title, star */}
        <div className="flex items-center gap-2 mb-0">
          <span className="text-lg font-bold text-black">{contact.name}</span>
          <Star className="w-4 h-4 text-gray-300" />
        </div>
        <div className="text-sm text-gray-500 mb-2">{contact.title}, {contact.company}</div>
        {/* Action buttons */}
        <div className="flex items-center gap-3 mb-2">
          <button className="rounded-full border border-gray-200 w-10 h-10 flex items-center justify-center hover:bg-gray-100" title="Call">
            <Phone className="w-5 h-5 text-gray-700" />
          </button>
          <button className="rounded-full border border-gray-200 w-10 h-10 flex items-center justify-center hover:bg-gray-100" title="Message">
            <MessageCircle className="w-5 h-5 text-gray-700" />
          </button>
          <button className="rounded-full border border-gray-200 w-10 h-10 flex items-center justify-center hover:bg-gray-100" title="More">
            <MoreHorizontal className="w-5 h-5 text-gray-700" />
          </button>
        </div>
        {/* Date/time */}
        <div className="text-xs text-gray-500 mb-2">{dateStr} at {timeStr}</div>
      </div>
      {/* Call details card */}
      <div className="px-4 w-full">
        <div className="bg-white rounded-lg border border-gray-200 mb-3">
          <button
            className="flex items-center justify-between w-full px-4 py-3"
            onClick={() => setCallOpen((v) => !v)}
            aria-expanded={callOpen}
            type="button"
          >
            <span className="font-semibold text-base">Call</span>
            {callOpen ? (
              <ChevronUp className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            )}
          </button>
          {callOpen && (
            <div className="px-4 pb-4">
              <div className="flex items-center gap-2 mb-2">
                <span className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold ${callTypeColor}`}>
                  {callTypeIcon}
                  {callTypeLabel}
                </span>
                {call.duration && (
                  <span className="ml-2 text-xs text-gray-700 font-medium">{call.duration}</span>
                )}
              </div>
              <div className="text-sm text-gray-700 mb-1">
                <span className="font-semibold">From:</span> {call.from}
              </div>
              <div className="text-sm text-gray-700">
                <span className="font-semibold">To:</span> {call.to}
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Contact info card */}
      <div className="px-4 w-full">
        <div className="bg-white rounded-lg border border-gray-200 mb-3">
          <button
            className="flex items-center justify-between w-full px-4 py-3"
            onClick={() => setInfoOpen((v) => !v)}
            aria-expanded={infoOpen}
            type="button"
          >
            <span className="font-semibold text-base">Contact information</span>
            {infoOpen ? (
              <ChevronUp className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            )}
          </button>
          {infoOpen && (
            <div className="px-4 pb-4">
              <div className="flex items-center gap-2 mb-2">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-xs bg-gray-100 text-gray-700 rounded px-2 py-0.5">Shared contact</span>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-900">{contact.name}</span>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-4 h-4 flex items-center justify-center">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M12 2l7 7-7 7-7-7 7-7z" stroke="#9ca3af" strokeWidth="2" /></svg>
                </span>
                <span className="text-sm text-gray-900">{contact.title}</span>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-4 h-4 flex items-center justify-center">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="#9ca3af" strokeWidth="2" /></svg>
                </span>
                <span className="text-sm text-gray-900">{contact.company}</span>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <Globe className="w-4 h-4 text-gray-400" />
                <a href={contact.website} className="text-sm text-green-700 hover:underline">{contact.website}</a>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-green-700">{contact.phone}</span>
                <span className="ml-2 text-xs bg-gray-100 text-gray-700 rounded px-2 py-0.5">Default</span>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-green-700">{contact.email}</span>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <MessageSquare className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500">Notes</span>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-4 h-4 flex items-center justify-center">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="#9ca3af" strokeWidth="2" /></svg>
                </span>
                <span className="text-sm text-gray-900">Favorite Ice Cream</span>
              </div>
              <div className="text-sm text-gray-500 mb-2 ml-6">{contact.favoriteIceCream}</div>
              <div className="mt-4">
                <button
                  className="w-full flex items-center justify-center gap-2 border border-gray-300 rounded px-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-100"
                  type="button"
                >
                  <Edit2 className="w-5 h-5 mr-1" />
                  Edit contact
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <div style={{ flex: 1 }} />
    </div>
  );
}