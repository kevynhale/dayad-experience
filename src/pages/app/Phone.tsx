import React from "react";
import { useNavigate, useLocation, Routes, Route, Navigate } from "react-router-dom";
import { Phone, Voicemail, Printer, User } from "lucide-react";
import { PhoneTabLayout } from "@/components/PhoneTabLayout";

// --- Tab Content Components ---
function CallsTabContent() {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Calls</h2>
      <p className="text-lg text-gray-600">This is the Calls tab content.</p>
    </div>
  );
}
function VoicemailsTabContent() {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Voicemails</h2>
      <p className="text-lg text-gray-600">This is the Voicemails tab content.</p>
    </div>
  );
}
function FaxTabContent() {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Fax</h2>
      <p className="text-lg text-gray-600">This is the Fax tab content.</p>
    </div>
  );
}

// --- Left Nav ---
function PhoneLeftNav({ selectedTab }: { selectedTab: string }) {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col h-full">
      <div className="pt-6 pb-2 px-6">
        <h2 className="font-bold text-lg mb-5">Phone</h2>
        {/* Dial action as a div, not a button, to avoid nesting issues */}
        <div
          className="w-full flex items-center justify-center bg-black text-white font-semibold rounded transition hover:bg-gray-900 h-10 mb-4 cursor-pointer"
          tabIndex={0}
          role="button"
          aria-label="Dial"
          onClick={() => {/* handle dial action here if needed */}}
          onKeyDown={e => {
            if (e.key === "Enter" || e.key === " ") {
              // handle dial action here if needed
            }
          }}
        >
          <span className="text-base">Dial</span>
        </div>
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
    </div>
  );
}

// --- Main Phone Component ---
export default function Phone() {
  const location = useLocation();
  let tab = "calls";
  if (location.pathname.endsWith("/voicemails")) tab = "voicemails";
  else if (location.pathname.endsWith("/fax")) tab = "fax";

  return (
    <PhoneTabLayout
      leftNav={<PhoneLeftNav selectedTab={tab} />}
      middle={
        <Routes>
          <Route index element={<CallsTabContent />} />
          <Route path="voicemails" element={<VoicemailsTabContent />} />
          <Route path="fax" element={<FaxTabContent />} />
          <Route path="*" element={<Navigate to="." replace />} />
        </Routes>
      }
      rightPanel={null}
    />
  );
}