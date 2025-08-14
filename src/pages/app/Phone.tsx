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
        {/* Dial button */}
        <button
          className="w-full flex items-center justify-center bg-black text-white font-semibold rounded transition hover:bg-gray-900 h-10 mb-4"
          type="button"
        >
          <span className="text-base">Dial</span>
        </button>
        {/* Tab buttons as siblings, not nested */}
        <div className="flex flex-col gap-1">
          <button
            type="button"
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
            type="button"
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
            type="button"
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

// ... rest of the file unchanged ...
// (No changes needed to CallsTabContent, VoicemailsTabContent, FaxTabContent, PhoneTabLayout, etc.)

export default function Phone() {
  const location = useLocation();
  // Determine which tab is active based on the route
  let tab = "calls";
  if (location.pathname.endsWith("/voicemails")) tab = "voicemails";
  else if (location.pathname.endsWith("/fax")) tab = "fax";

  // ... rest of the Phone component unchanged ...
  // (CallsTabContent, VoicemailsTabContent, FaxTabContent, etc.)
  // (No changes needed here)
  // ... (rest of the file as before) ...
  // (For brevity, not repeating unchanged code)
  // (If you want the full file, let me know!)
}