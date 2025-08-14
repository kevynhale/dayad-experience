import React, { useState } from "react";
import { PhoneListLayout } from "@/components/PhoneListLayout";
import { Phone, Voicemail, Printer, ChevronDown, Star, X, User, MoreVertical } from "lucide-react";

// Mock data for voicemails
const VOICEMAILS = [
  {
    id: 1,
    name: "Rene B",
    avatar: "",
    unread: true,
    time: "05:45 PM",
    date: "August 13 at 05:45 PM",
    duration: "00:23",
    ext: "1023",
    number: "(801) 900-4622",
    org: "GoTo",
    title: "Support",
    email: "rene.b@goto.com",
    phone: "8019004622",
    website: "http://goto.com",
    shared: false,
  },
  {
    id: 2,
    name: "Main Office",
    avatar: "",
    unread: false,
    time: "04:10 PM",
    date: "August 13 at 04:10 PM",
    duration: "01:12",
    ext: "1000",
    number: "(801) 900-1000",
    org: "GoTo",
    title: "Reception",
    email: "main.office@goto.com",
    phone: "8019001000",
    website: "http://goto.com",
    shared: true,
  },
];

// Sidebar nav (same as calls)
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
          </button>
          <button className={`w-full flex items-center px-3 py-2 rounded mb-1 text-base font-medium transition
            ${selected === "voicemails" ? "bg-[#1b8756] text-white" : "bg-transparent text-black hover:bg-gray-100"}`}>
            <Voicemail className="w-5 h-5 mr-2" />
            Voicemails
            <span className="ml-auto text-xs font-bold">{VOICEMAILS.filter(v => v.unread).length}</span>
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
          <span className="inline-flex items-center justify-center rounded-full font-bold text-white bg-gray-400 w-7 h-7 text-base">RB</span>
          <span className="text-base text-black">Rene B</span>
          <span className="ml-auto text-xs text-gray-500">1</span>
        </div>
      </div>
      <div className="flex-1" />
      <div className="px-6 py-4 border-t border-gray-200">
        <div className="text-xs text-gray-500 font-semibold mb-1">Ext. 1023</div>
        <div className="text-sm text-gray-700">+1 438-700-6368</div>
      </div>
    </div>
  );
}

// Voicemail list item
function VoicemailListItem({
  voicemail,
  selected,
  hovered,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: {
  voicemail: typeof VOICEMAILS[0];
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
      <span className="inline-flex items-center justify-center rounded-full font-bold text-white bg-[#357a4b] w-11 h-11 text-lg mr-4">{
        voicemail.name.split(" ").map(n => n[0]).join("").slice(0,2).toUpperCase()
      }</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-base text-black">{voicemail.name}</span>
          {voicemail.unread && (
            <span className="ml-2 w-3 h-3 rounded-full bg-blue-600 inline-block" />
          )}
        </div>
        <div className="text-sm text-gray-500">
          {voicemail.ext} &rarr; {voicemail.number}
        </div>
      </div>
      <div className="flex flex-col items-end ml-4">
        <span className="text-sm text-gray-700">{voicemail.time}</span>
      </div>
    </div>
  );
}

// Voicemail list
function VoicemailList({
  voicemails,
  selectedId,
  setSelectedId,
  hoveredId,
  setHoveredId,
}: {
  voicemails: typeof VOICEMAILS;
  selectedId: number | null;
  setSelectedId: (id: number) => void;
  hoveredId: number | null;
  setHoveredId: (id: number | null) => void;
}) {
  return (
    <div className="flex-1 min-h-0 flex flex-col">
      <div className="flex items-center justify-between px-6 pt-6 pb-2 border-b border-gray-200">
        <h1 className="text-2xl font-bold">Voicemails</h1>
        <button className="text-sm text-black font-medium flex items-center gap-1 hover:underline">
          <span>✓</span> Mark all as seen
        </button>
      </div>
      <div className="px-6 py-2 text-xs text-gray-700 font-semibold">Today</div>
      <div className="flex-1 min-h-0">
        {voicemails.map((voicemail) => (
          <VoicemailListItem
            key={voicemail.id}
            voicemail={voicemail}
            selected={selectedId === voicemail.id}
            hovered={hoveredId === voicemail.id}
            onClick={() => setSelectedId(voicemail.id)}
            onMouseEnter={() => setHoveredId(voicemail.id)}
            onMouseLeave={() => setHoveredId(null)}
          />
        ))}
      </div>
    </div>
  );
}

// Details panel
function VoicemailDetails({ voicemail, onClose }: { voicemail: typeof VOICEMAILS[0]; onClose: () => void }) {
  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex items-center justify-between px-8 pt-8 pb-2">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center rounded-full font-bold text-white bg-gray-300 w-16 h-16 text-2xl">{
            voicemail.name.split(" ").map(n => n[0]).join("").slice(0,2).toUpperCase()
          }</span>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-black">{voicemail.name}</span>
              <Star className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-sm text-gray-500">{voicemail.title}, {voicemail.org}</div>
          </div>
        </div>
        <button className="ml-auto p-2 rounded hover:bg-gray-100" onClick={onClose}>
          <X className="w-6 h-6 text-black" />
        </button>
      </div>
      <div className="flex items-center justify-center gap-4 py-2">
        <button className="p-2 rounded-full hover:bg-gray-100"><Voicemail className="w-5 h-5 text-black" /></button>
        <button className="p-2 rounded-full hover:bg-gray-100"><MoreVertical className="w-5 h-5 text-black" /></button>
      </div>
      <div className="text-center text-xs text-gray-500 mb-2">{voicemail.date}</div>
      <div className="bg-white rounded-lg shadow border border-gray-200 mx-6 mb-4 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Voicemail className="w-5 h-5 text-[#1b8756]" />
          <span className="font-semibold text-black">Voicemail</span>
          <span className="text-gray-500 text-sm">{voicemail.duration}</span>
        </div>
        <div className="text-sm text-gray-700 mb-1">
          <span className="font-semibold">From:</span> Ext {voicemail.ext} on +1 438-700-6368
        </div>
        <div className="text-sm text-gray-700">
          <span className="font-semibold">To:</span> {voicemail.number}
        </div>
      </div>
      <div className="bg-white rounded-lg shadow border border-gray-200 mx-6 mb-4 p-4">
        <div className="flex items-center gap-2 mb-2">
          <ChevronDown className="w-4 h-4 text-gray-500" />
          <span className="font-semibold text-black">Contact information</span>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <User className="w-4 h-4 text-gray-500" />
          <span className="text-black">{voicemail.name}</span>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-gray-500">{voicemail.title}</span>
          <span className="text-gray-500">{voicemail.org}</span>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <a href={voicemail.website} className="text-blue-700 hover:underline">{voicemail.website}</a>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <a href={`tel:${voicemail.phone}`} className="text-blue-700 hover:underline">{voicemail.phone}</a>
          <span className="ml-2 text-xs text-gray-500 bg-gray-100 rounded px-2 py-0.5">Default</span>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <a href={`mailto:${voicemail.email}`} className="text-blue-700 hover:underline">{voicemail.email}</a>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-gray-400">Notes</span>
        </div>
      </div>
    </div>
  );
}

// Placeholder for nothing selected
function NothingSelected() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-gray-400">
      <Voicemail className="w-12 h-12 mb-4" />
      <div className="text-lg font-semibold mb-2">Nothing selected</div>
      <div className="text-base">Select a voicemail from the list for more options.</div>
    </div>
  );
}

export default function PhoneVoicemails() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const selectedVoicemail = VOICEMAILS.find(v => v.id === selectedId);

  return (
    <PhoneListLayout
      sidebar={<SidebarNav selected="voicemails" />}
      list={
        <VoicemailList
          voicemails={VOICEMAILS}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          hoveredId={hoveredId}
          setHoveredId={setHoveredId}
        />
      }
      details={
        selectedVoicemail ? (
          <VoicemailDetails voicemail={selectedVoicemail} onClose={() => setSelectedId(null)} />
        ) : (
          <NothingSelected />
        )
      }
    />
  );
}