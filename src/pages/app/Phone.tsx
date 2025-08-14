import React from "react";
import { Routes, Route, useNavigate, useLocation, Navigate, Outlet } from "react-router-dom";
import { Phone, Voicemail, Printer } from "lucide-react";

const PHONE_TABS = [
  { key: "calls", label: "Calls", icon: Phone, path: "/app/phone" },
  { key: "voicemails", label: "Voicemails", icon: Voicemail, path: "/app/phone/voicemails" },
  { key: "fax", label: "Fax", icon: Printer, path: "/app/phone/fax" },
];

function getSelectedTab(pathname: string): "calls" | "voicemails" | "fax" {
  if (pathname.startsWith("/app/phone/voicemails")) return "voicemails";
  if (pathname.startsWith("/app/phone/fax")) return "fax";
  return "calls";
}

function CallsPage() {
  return (
    <div className="p-8">
      <h2 className="text-xl font-bold mb-2">Calls</h2>
      <p className="text-gray-600">This is the Calls subpage.</p>
    </div>
  );
}
function VoicemailsPage() {
  return (
    <div className="p-8">
      <h2 className="text-xl font-bold mb-2">Voicemails</h2>
      <p className="text-gray-600">This is the Voicemails subpage.</p>
    </div>
  );
}
function FaxPage() {
  return (
    <div className="p-8">
      <h2 className="text-xl font-bold mb-2">Fax</h2>
      <p className="text-gray-600">This is the Fax subpage.</p>
    </div>
  );
}

function PhoneTabs() {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedTab = getSelectedTab(location.pathname);

  return (
    <div className="w-full flex flex-col">
      <div className="flex w-full rounded-lg bg-gray-100 border border-gray-200 mb-0 overflow-hidden">
        {PHONE_TABS.map(tab => {
          const active = selectedTab === tab.key;
          return (
            <button
              key={tab.key}
              className={`flex-1 flex flex-col items-center justify-center gap-1 py-2 text-xs font-medium transition-colors relative
                ${active
                  ? "bg-white text-black"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
              style={{
                borderRight: tab.key !== "fax" ? "1px solid #e5e7eb" : undefined,
                minWidth: 0,
                outline: "none",
                position: "relative",
                padding: 0,
              }}
              onClick={() => navigate(tab.path)}
              type="button"
            >
              <span className="flex items-center gap-1">
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </span>
              {/* Green bar indicator */}
              <span
                className="absolute left-0 right-0 bottom-0"
                style={{
                  height: 3,
                  background: active ? "#22c55e" : "transparent",
                  borderRadius: 2,
                  transition: "background 0.18s",
                }}
              />
            </button>
          );
        })}
      </div>
      <div className="flex-1 min-h-0">
        <Outlet />
      </div>
    </div>
  );
}

export default function Phone() {
  return (
    <Routes>
      <Route element={<PhoneTabs />}>
        <Route index element={<CallsPage />} />
        <Route path="voicemails" element={<VoicemailsPage />} />
        <Route path="fax" element={<FaxPage />} />
        {/* Redirect any unknown subroute to calls */}
        <Route path="*" element={<Navigate to="" replace />} />
      </Route>
    </Routes>
  );
}