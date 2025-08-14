import React from "react";
import { X, Star, Phone, User, Globe, Mail, Edit2, ChevronDown, ChevronUp, ChevronRight, MessageSquare, Info, ArrowUpRight, ArrowDownLeft } from "lucide-react";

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
};

type Props = {
  call?: Call | null;
  onClose?: () => void;
};

export function CallDetailsPanel({ call, onClose }: Props) {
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

  // Selected state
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
  };

  // Call type icon and label
  let callTypeIcon = <Phone className="w-5 h-5" />;
  let callTypeLabel = "Call";
  let callTypeColor = "bg-gray-200 text-gray-700";
  if (call.type === "missed") {
    callTypeIcon = <ArrowDownLeft className="w-5 h-5 text-red-600" />;
    callTypeLabel = "Missed call";
    callTypeColor = "bg-red-100 text-red-700";
  } else if (call.type === "outgoing") {
    callTypeIcon = <ArrowUpRight className="w-5 h-5 text-green-700" />;
    callTypeLabel = "Outgoing call";
    callTypeColor = "bg-green-100 text-green-700";
  } else if (call.type === "incoming") {
    callTypeIcon = <ArrowDownLeft className="w-5 h-5 text-blue-700" />;
    callTypeLabel = "Incoming call";
    callTypeColor = "bg-blue-100 text-blue-700";
  }

  return (
    <div className="flex flex-col h-full w-full bg-white">
      {/* Top: Avatar, name, star, close */}
      <div className="flex items-center gap-4 px-8 pt-8 pb-2 relative">
        <div className="flex flex-col items-center">
          <span
            className="flex items-center justify-center rounded-full font-bold text-gray-700 bg-gray-200"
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
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">{contact.name}</span>
            <Star className="w-5 h-5 text-gray-300" />
          </div>
          <div className="text-base text-gray-500">{contact.title}, {contact.company}</div>
        </div>
        <button
          className="absolute right-6 top-8 p-1 rounded hover:bg-gray-100"
          aria-label="Close"
          onClick={onClose}
        >
          <X className="w-6 h-6 text-gray-500" />
        </button>
      </div>
      {/* Call time */}
      <div className="flex items-center justify-center text-gray-500 text-sm mb-2">
        August 13 at {call.time}
      </div>
      {/* Call details */}
      <div className="px-6">
        <div className="bg-gray-50 rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <span className={`rounded p-1 ${callTypeColor}`}>{callTypeIcon}</span>
            <span className="font-semibold text-base">{callTypeLabel}</span>
            {call.duration && (
              <span className="ml-2 text-gray-700 font-medium">{call.duration}</span>
            )}
          </div>
          <div className="text-sm text-gray-700">
            <div>
              <span className="font-semibold">From:</span> Ext 1022 on +1 438-700-6367
            </div>
            <div>
              <span className="font-semibold">To:</span> {call.to}
            </div>
          </div>
        </div>
      </div>
      {/* Contact info */}
      <div className="px-6">
        <div className="border-b border-gray-200 mb-2" />
        <div className="flex items-center gap-2 mb-2">
          <User className="w-5 h-5 text-gray-400" />
          <span className="font-medium text-gray-900">{contact.name}</span>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <Globe className="w-5 h-5 text-gray-400" />
          <a href={contact.website} className="text-blue-700 hover:underline">{contact.website}</a>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <Phone className="w-5 h-5 text-gray-400" />
          <span className="text-gray-900">{contact.phone}</span>
          <span className="ml-2 text-xs bg-gray-100 text-gray-600 rounded px-2 py-0.5">Default</span>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <Mail className="w-5 h-5 text-gray-400" />
          <span className="text-gray-900">{contact.email}</span>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <MessageSquare className="w-5 h-5 text-gray-400" />
          <span className="text-gray-500">Notes</span>
        </div>
        <button className="mt-4 w-full flex items-center justify-center gap-2 border border-gray-300 rounded px-4 py-2 text-base font-medium text-gray-900 hover:bg-gray-100">
          <Edit2 className="w-5 h-5 mr-1" />
          Edit contact
        </button>
      </div>
    </div>
  );
}