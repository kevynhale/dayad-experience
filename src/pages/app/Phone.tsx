import React, { useState } from "react";
import { useNavigate, useLocation, Routes, Route, Navigate } from "react-router-dom";
import { Phone, Voicemail, Printer, ChevronRight, ChevronDown, Star, X, User, PhoneOutgoing, PhoneIncoming, PhoneMissed, MoreVertical } from "lucide-react";
import { PhoneTabLayout } from "@/components/PhoneTabLayout";

// Mock data for calls
const CALLS = [
  {
    id: 1,
    name: "Kevyn Hale",
    avatar: "",
    unread: true,
    missed: true,
    outgoing: false,
    incoming: false,
    time: "06:07 PM",
    date: "August 13 at 06:05 PM",
    duration: "00:00",
    from: "1022",
    to: "(801) 900-4621",
    direction: "missed",
    details: {
      org: "GoTo",
      title: "Dev",
      email: "kevyn.hale@goto.com",
      phone: "8019004621",
      website: "http://goto.com",
    },
  },
  {
    id: 2,
    name: "Kevyn Hale",
    avatar: "",
    unread: false,
    missed: false,
    outgoing: true,
    incoming: false,
    time: "06:05 PM",
    date: "August 13 at 06:05 PM",
    duration: "00:07",
    from: "1022",
    to: "(801) 900-4621",
    direction: "outgoing",
    details: {
      org: "GoTo",
      title: "Dev",
      email: "kevyn.hale@goto.com",
      phone: "8019004621",
      website: "http://goto.com",
    },
  },
  {
    id: 3,
    name: "Kevyn Hale",
    avatar: "",
    unread: false,
    missed: false,
    outgoing: true,
    incoming: false,
    time: "06:01 PM",
    date: "August 13 at 06:01 PM",
    duration: "00:05",
    from: "1022",
    to: "(801) 900-4621",
    direction: "outgoing",
    details: {
      org: "GoTo",
      title: "Dev",
      email: "kevyn.hale@goto.com",
      phone: "8019004621",
      website: "http://goto.com",
    },
  },
];

// Left nav for Phone
function PhoneLeftNav({ selectedTab }: { selectedTab: string }) {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col h-full">
      <div className="pt-6 pb-2 px-6">
        <h2 className="font-bold text-lg mb-5">Phone</h2>
        <button className="w-full flex items-center justify-center bg-black text-white font-semibold rounded transition hover:bg-gray-900 h-10 mb-4">
          <span className="text-base">Dial</span>
        </button>
        <div className="flex flex-col gap-1">
          <button
            className={`flex items-center gap-2 px-3 py-2 rounded font-medium text-base transition ${
              selectedTab === "calls"
                ? "bg-[#22a366] text-white"
                : "bg-transparent text-black hover:bg-gray-100"
            }`}
            onClick={() => navigate("/app/phone")}
          >
            <Phone className="w-5 h-5" />
            Calls
            <span className="ml-auto text-xs font-bold bg-[#22a366] text-white rounded-full px-2 py-0.5">{CALLS.filter(c => c.unread).length}</span>
          </button>
          <button
            className={`flex items-center gap-2 px-3 py-2 rounded font-medium text-base transition ${
              selectedTab === "voicemails"
                ? "bg-[#22a366] text-white"
                : "bg-transparent text-black hover:bg-gray-100"
            }`}
            onClick={() => navigate("/app/phone/voicemails")}
          >
            <Voicemail className="w-5 h-5" />
            Voicemails
          </button>
          <button
            className={`flex items-center gap-2 px-3 py-2 rounded font-medium text-base transition ${
              selectedTab === "fax"
                ? "bg-[#22a366] text-white"
                : "bg-transparent text-black hover:bg-gray-100"
            }`}
            onClick={() => navigate("/app/phone/fax")}
          >
            <Printer className="w-5 h-5" />
            Fax
          </button>
        </div>
      </div>
      <div className="flex-1 flex flex-col justify-center items-center text-gray-400">
        <User className="w-10 h-10 mb-2" />
        <span className="text-base">Your favorite contacts will appear here</span>
      </div>
      <div className="px-6 pb-4">
        <div className="text-xs text-gray-500 mb-1">Recent activity</div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center rounded-full font-bold text-white bg-[#4b9b6a]" style={{ width: 28, height: 28, fontSize: 14 }}>KH</span>
          <span className="text-black font-medium">Kevyn Hale</span>
          <span className="ml-auto text-xs text-gray-500">1</span>
        </div>
      </div>
      <div className="border-t border-gray-200 px-6 py-3 text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4" />
          Ext. 1022
        </div>
        <div>+1 438-700-6367</div>
      </div>
    </div>
  );
}

// Call list item
function CallListItem({
  call,
  selected,
  hovered,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: {
  call: typeof CALLS[0];
  selected: boolean;
  hovered: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  let bg = "bg-white";
  if (selected) bg = "bg-[#eaf4ef]";
  else if (hovered) bg = "bg-[#f5f6f7]";

  return (
    <div
      className={`flex items-center px-6 py-4 border-b border-gray-200 cursor-pointer transition ${bg}`}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      tabIndex={0}
      style={{ minHeight: 72 }}
    >
      {/* Unread blue dot */}
      <div className="w-6 flex justify-center items-center">
        {call.unread && (
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-blue-600" />
        )}
      </div>
      {/* Avatar */}
      <span className="inline-flex items-center justify-center rounded-full font-bold text-white bg-[#4b9b6a] mr-4" style={{ width: 40, height: 40, fontSize: 16 }}>
        KH
      </span>
      {/* Main info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-base text-black">{call.name}</span>
          {call.missed && (
            <span className="text-xs text-[#e53935] font-semibold ml-2 flex items-center">
              <PhoneMissed className="w-4 h-4 mr-1" />
              Missed call
            </span>
          )}
          {call.outgoing && (
            <span className="text-xs text-black font-semibold ml-2 flex items-center">
              <PhoneOutgoing className="w-4 h-4 mr-1" />
              Outgoing call - {call.duration}
            </span>
          )}
          {call.incoming && (
            <span className="text-xs text-black font-semibold ml-2 flex items-center">
              <PhoneIncoming className="w-4 h-4 mr-1" />
              Incoming call - {call.duration}
            </span>
          )}
        </div>
        <div className="text-sm text-gray-600">
          {call.from} &rarr; {call.to}
        </div>
      </div>
      {/* Time */}
      <div className="ml-4 text-sm text-gray-500 font-medium">{call.time}</div>
    </div>
  );
}

// Call details panel
function CallDetailsPanel({ call, onClose }: { call: typeof CALLS[0]; onClose: () => void }) {
  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex items-center justify-between px-8 pt-8 pb-2">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center rounded-full font-bold text-white bg-[#bdbdbd]" style={{ width: 56, height: 56, fontSize: 22 }}>KH</span>
          <div>
            <div className="font-bold text-lg text-black">{call.name}</div>
            <div className="text-sm text-gray-500">Dev, GoTo</div>
          </div>
          <Star className="w-5 h-5 ml-2 text-gray-400" />
        </div>
        <button className="p-1 rounded hover:bg-gray-100" onClick={onClose}>
          <X className="w-6 h-6 text-gray-500" />
        </button>
      </div>
      <div className="px-8 pt-2 pb-4 text-sm text-gray-500">{call.date}</div>
      <div className="px-8">
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <PhoneOutgoing className="w-5 h-5 text-[#22a366]" />
            <span className="font-semibold text-black">Outgoing call</span>
            <span className="ml-2 text-gray-700">{call.duration}</span>
          </div>
          <div className="text-sm text-gray-700">
            <div>
              <span className="font-medium">From:</span> Ext {call.from} on +1 438-700-6367
            </div>
            <div>
              <span className="font-medium">To:</span> {call.to}
            </div>
          </div>
        </div>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
          <div className="font-semibold text-black mb-2">Contact information</div>
          <div className="flex flex-col gap-1 text-sm">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gray-500" />
              {call.name}
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4" />
              Dev
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4" />
              GoTo
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4" />
              <a href={call.details.website} className="text-blue-700 hover:underline">{call.details.website}</a>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4" />
              <span>{call.details.phone}</span>
              <span className="ml-2 text-xs bg-gray-200 rounded px-2 py-0.5">Default</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4" />
              <span>{call.details.email}</span>
            </div>
          </div>
        </div>
        <button className="w-full bg-white border border-gray-300 rounded px-4 py-2 text-base font-medium flex items-center gap-2 hover:bg-gray-50">
          <MoreVertical className="w-5 h-5" />
          Edit contact
        </button>
      </div>
    </div>
  );
}

// Empty details panel
function EmptyDetailsPanel() {
  return (
    <div className="flex flex-col h-full w-full items-center justify-center text-gray-400">
      <Phone className="w-12 h-12 mb-4" />
      <div className="font-semibold text-lg mb-2">Nothing selected</div>
      <div className="text-base">Select a call from the list for more options.</div>
    </div>
  );
}

// Calls tab content
function CallsTabContent() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <PhoneTabLayout
      leftNav={<PhoneLeftNav selectedTab="calls" />}
      middle={
        <div className="flex flex-col h-full w-full">
          <div className="flex items-center justify-between px-8 pt-8 pb-2 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-black">Calls</h1>
            <button className="text-sm text-gray-700 font-medium flex items-center gap-1 hover:underline">
              <span>✓</span> Mark all as seen
            </button>
          </div>
          <div className="px-8 py-2 text-xs text-gray-500 font-semibold">Today</div>
          <div className="flex-1 overflow-y-auto">
            {CALLS.map(call => (
              <CallListItem
                key={call.id}
                call={call}
                selected={selectedId === call.id}
                hovered={hoveredId === call.id}
                onClick={() => setSelectedId(call.id)}
                onMouseEnter={() => setHoveredId(call.id)}
                onMouseLeave={() => setHoveredId(null)}
              />
            ))}
          </div>
        </div>
      }
      rightPanel={
        selectedId
          ? <CallDetailsPanel call={CALLS.find(c => c.id === selectedId)!} onClose={() => setSelectedId(null)} />
          : <EmptyDetailsPanel />
      }
    />
  );
}

// Voicemails tab content (placeholder)
function VoicemailsTabContent() {
  return (
    <PhoneTabLayout
      leftNav={<PhoneLeftNav selectedTab="voicemails" />}
      middle={
        <div className="flex flex-col h-full w-full">
          <div className="flex items-center justify-between px-8 pt-8 pb-2 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-black">Voicemails</h1>
          </div>
          <div className="flex-1 flex items-center justify-center text-gray-400">
            Voicemails content coming soon.
          </div>
        </div>
      }
      rightPanel={<EmptyDetailsPanel />}
    />
  );
}

// Fax tab content (placeholder)
function FaxTabContent() {
  return (
    <PhoneTabLayout
      leftNav={<PhoneLeftNav selectedTab="fax" />}
      middle={
        <div className="flex flex-col h-full w-full">
          <div className="flex items-center justify-between px-8 pt-8 pb-2 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-black">Fax</h1>
          </div>
          <div className="flex-1 flex items-center justify-center text-gray-400">
            Fax content coming soon.
          </div>
        </div>
      }
      rightPanel={<EmptyDetailsPanel />}
    />
  );
}

export default function Phone() {
  const location = useLocation();
  // Determine which tab is active based on the route
  let tab = "calls";
  if (location.pathname.endsWith("/voicemails")) tab = "voicemails";
  else if (location.pathname.endsWith("/fax")) tab = "fax";

  return (
    <Routes>
      <Route index element={<CallsTabContent />} />
      <Route path="voicemails" element={<VoicemailsTabContent />} />
      <Route path="fax" element={<FaxTabContent />} />
      {/* fallback: redirect to calls */}
      <Route path="*" element={<Navigate to="." replace />} />
    </Routes>
  );
}