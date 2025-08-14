import React, { useState } from "react";
import { PhoneListLayout } from "@/components/PhoneListLayout";
import { Phone, Voicemail, Printer, ChevronRight, ChevronDown, Star, X, User, PhoneOutgoing, PhoneMissed, MoreVertical } from "lucide-react";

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
    ext: "1022",
    number: "(801) 900-4621",
    org: "GoTo",
    title: "Dev",
    email: "kevyn.hale@goto.com",
    phone: "8019004621",
    website: "http://goto.com",
    shared: true,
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
    ext: "1022",
    number: "(801) 900-4621",
    org: "GoTo",
    title: "Dev",
    email: "kevyn.hale@goto.com",
    phone: "8019004621",
    website: "http://goto.com",
    shared: true,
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
    ext: "1022",
    number: "(801) 900-4621",
    org: "GoTo",
    title: "Dev",
    email: "kevyn.hale@goto.com",
    phone: "8019004621",
    website: "http://goto.com",
    shared: true,
  },
];

// Sidebar nav
function SidebarNav({ selected }: { selected: string }) {
  return (
    <div className="flex flex-col h-full">
      <div className="pt-6 pb-2 px-6">
        <h2 className="font-bold text-lg mb-5">Phone</h2>
        <button className="w-full flex items-center justify-center bg-black text-white font-semibold transition hover:bg-gray-900 h-10 rounded mb-4">
          <Phone className="w-5 h-5 mr-2" />
          Dial
        </button>
        <nav>
          <button className={`w-full flex items-center px-3 py-2 rounded mb-1 text-base font-medium transition
            ${selected === "calls" ? "bg-[#1b8756] text-white" : "bg-transparent text-black hover:bg-gray-100"}`}>
            <Phone className="w-5 h-5 mr-2" />
            Calls
            <span className="ml-auto text-xs font-bold">{CALLS.filter(c => c.unread).length}</span>
          </button>
          <button className={`w-full flex items-center px-3 py-2 rounded mb-1 text-base font-medium transition
            ${selected === "voicemails" ? "bg-[#1b8756] text-white" : "bg-transparent text-black hover:bg-gray-100"}`}>
            <Voicemail className="w-5 h-5 mr-2" />
            Voicemails
          </button>
          <button className={`w-full flex items-center px-3 py-2 rounded mb-1 text-base font-medium transition
            ${selected === "fax" ? "bg-[#1b8756] text-white" : "bg-transparent text-black hover:bg-gray-100"}`}>
            <Printer className="w-5 h-5 mr-2" />
            Fax
          </button>
        </nav>
      </div>
      <div className="px-6 pt-6 pb-2">
        <div className="text-xs font-semibold text-gray-700 mb-2">Favorites</div>
        <div className="flex flex-col items-center text-center text-gray-400 py-4">
          <User className="w-10 h-10 mb-2" />
          <span className="text-base">Your favorite contacts will appear here</span>
        </div>
      </div>
      <div className="px-6 pt-2 pb-2">
        <div className="text-xs font-semibold text-gray-700 mb-2">Recent activity</div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center rounded-full font-bold text-white bg-gray-400 w-7 h-7 text-base">KH</span>
          <span className="text-base text-black">Kevyn Hale</span>
          <span className="ml-auto text-xs text-gray-500">1</span>
        </div>
      </div>
      <div className="flex-1" />
      <div className="px-6 py-4 border-t border-gray-200">
        <div className="text-xs text-gray-500 font-semibold mb-1">Ext. 1022</div>
        <div className="text-sm text-gray-700">+1 438-700-6367</div>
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
      <span className="inline-flex items-center justify-center rounded-full font-bold text-white bg-[#357a4b] w-11 h-11 text-lg mr-4">KH</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-base text-black">{call.name}</span>
          {call.unread && (
            <span className="ml-2 w-3 h-3 rounded-full bg-blue-600 inline-block" />
          )}
          {call.missed && (
            <span className="ml-2 text-xs text-red-600 font-semibold flex items-center">
              <PhoneMissed className="w-4 h-4 mr-1" />
              Missed call
            </span>
          )}
          {call.outgoing && (
            <span className="ml-2 text-xs text-black font-semibold flex items-center">
              <PhoneOutgoing className="w-4 h-4 mr-1" />
              Outgoing call - {call.duration}
            </span>
          )}
        </div>
        <div className="text-sm text-gray-500">
          {call.ext} &rarr; {call.number}
        </div>
      </div>
      <div className="flex flex-col items-end ml-4">
        <span className="text-sm text-gray-700">{call.time}</span>
      </div>
    </div>
  );
}

// Call list
function CallList({
  calls,
  selectedId,
  setSelectedId,
  hoveredId,
  setHoveredId,
}: {
  calls: typeof CALLS;
  selectedId: number | null;
  setSelectedId: (id: number) => void;
  hoveredId: number | null;
  setHoveredId: (id: number | null) => void;
}) {
  return (
    <div className="flex-1 min-h-0 flex flex-col">
      <div className="flex items-center justify-between px-6 pt-6 pb-2 border-b border-gray-200">
        <h1 className="text-2xl font-bold">Calls</h1>
        <button className="text-sm text-black font-medium flex items-center gap-1 hover:underline">
          <span>✓</span> Mark all as seen
        </button>
      </div>
      <div className="px-6 py-2 text-xs text-gray-700 font-semibold">Today</div>
      <div className="flex-1 min-h-0">
        {calls.map((call) => (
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
  );
}

// Details panel
function CallDetails({ call, onClose }: { call: typeof CALLS[0]; onClose: () => void }) {
  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex items-center justify-between px-8 pt-8 pb-2">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center rounded-full font-bold text-white bg-gray-300 w-16 h-16 text-2xl">KH</span>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-black">{call.name}</span>
              <Star className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-sm text-gray-500">{call.title}, {call.org}</div>
          </div>
        </div>
        <button className="ml-auto p-2 rounded hover:bg-gray-100" onClick={onClose}>
          <X className="w-6 h-6 text-black" />
        </button>
      </div>
      <div className="flex items-center justify-center gap-4 py-2">
        <button className="p-2 rounded-full hover:bg-gray-100"><Phone className="w-5 h-5 text-black" /></button>
        <button className="p-2 rounded-full hover:bg-gray-100"><Voicemail className="w-5 h-5 text-black" /></button>
        <button className="p-2 rounded-full hover:bg-gray-100"><MoreVertical className="w-5 h-5 text-black" /></button>
      </div>
      <div className="text-center text-xs text-gray-500 mb-2">{call.date}</div>
      <div className="bg-white rounded-lg shadow border border-gray-200 mx-6 mb-4 p-4">
        <div className="flex items-center gap-2 mb-2">
          <PhoneOutgoing className="w-5 h-5 text-[#1b8756]" />
          <span className="font-semibold text-black">Outgoing call</span>
          <span className="text-gray-500 text-sm">{call.duration}</span>
        </div>
        <div className="text-sm text-gray-700 mb-1">
          <span className="font-semibold">From:</span> Ext {call.ext} on +1 438-700-6367
        </div>
        <div className="text-sm text-gray-700">
          <span className="font-semibold">To:</span> {call.number}
        </div>
      </div>
      <div className="bg-white rounded-lg shadow border border-gray-200 mx-6 mb-4 p-4">
        <div className="flex items-center gap-2 mb-2">
          <ChevronDown className="w-4 h-4 text-gray-500" />
          <span className="font-semibold text-black">Contact information</span>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <User className="w-4 h-4 text-gray-500" />
          <span className="text-black">{call.name}</span>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-gray-500">Dev</span>
          <span className="text-gray-500">GoTo</span>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <a href={call.website} className="text-blue-700 hover:underline">{call.website}</a>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <a href={`tel:${call.phone}`} className="text-blue-700 hover:underline">{call.phone}</a>
          <span className="ml-2 text-xs text-gray-500 bg-gray-100 rounded px-2 py-0.5">Default</span>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <a href={`mailto:${call.email}`} className="text-blue-700 hover:underline">{call.email}</a>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-gray-400">Notes</span>
        </div>
        <button className="w-full mt-2 bg-white border border-gray-300 rounded px-4 py-2 text-black font-medium hover:bg-gray-100 flex items-center gap-2">
          <Pencil className="w-4 h-4" />
          Edit contact
        </button>
      </div>
    </div>
  );
}

// Placeholder for nothing selected
function NothingSelected() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-gray-400">
      <Phone className="w-12 h-12 mb-4" />
      <div className="text-lg font-semibold mb-2">Nothing selected</div>
      <div className="text-base">Select a call from the list for more options.</div>
    </div>
  );
}

export default function PhoneCalls() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const selectedCall = CALLS.find(c => c.id === selectedId);

  return (
    <PhoneListLayout
      sidebar={<SidebarNav selected="calls" />}
      list={
        <CallList
          calls={CALLS}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          hoveredId={hoveredId}
          setHoveredId={setHoveredId}
        />
      }
      details={
        selectedCall ? (
          <CallDetails call={selectedCall} onClose={() => setSelectedId(null)} />
        ) : (
          <NothingSelected />
        )
      }
    />
  );
}