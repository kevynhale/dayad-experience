import React from "react";
import { Phone, Voicemail, Printer, Users, Grid3x3 } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

type AppInspectorPanelProps = {
  ext?: string;
  number?: string;
};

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

export function AppInspectorPanel({ ext = "1022", number = "+1 438-700-6367" }: AppInspectorPanelProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedTab = getSelectedTab(location.pathname);

  function handleTabClick(tab: typeof PHONE_TABS[number]) {
    navigate(tab.path);
  }

  return (
    <aside
      className="flex flex-col h-full"
      style={{
        width: "100%",
        maxWidth: 270,
        minWidth: 0,
        background: "#f7f7f7",
        borderRight: "1px solid rgba(88,121,143,0.5)",
        boxSizing: "border-box",
      }}
    >
      {/* Header */}
      <div className="px-2 pt-4 pb-2">
        <h2 className="text-2xl font-bold mb-2">Phone</h2>
        {/* Smaller Dial button */}
        <button
          className="w-full flex items-center justify-center bg-black text-white font-medium rounded-[7px] mb-3 transition hover:bg-gray-900"
          style={{
            minHeight: 26,
            fontSize: 12,
            gap: 5,
            padding: "0 0",
            marginLeft: 0,
            marginRight: 0,
            marginTop: 0,
            marginBottom: 0,
            lineHeight: 1.1,
            borderRadius: 7,
          }}
          type="button"
        >
          <Grid3x3 className="w-4 h-4 mr-1" />
          <span style={{ fontSize: 12, fontWeight: 500, padding: 0 }}>Dial</span>
        </button>
        {/* Tab buttons with green bar indicator */}
        <div className="flex w-full rounded-lg bg-gray-100 border border-gray-200 mb-4 overflow-hidden">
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
                onClick={() => handleTabClick(tab)}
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
      </div>
      {/* Favorites */}
      <div className="px-5 pt-6 pb-2">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg font-semibold">▼</span>
          <span className="text-base font-semibold">Favorites</span>
        </div>
        <div className="flex flex-col items-center text-center text-gray-400 py-4">
          <Users className="w-10 h-10 mb-2" />
          <span className="text-base">Your favorite contacts will appear here</span>
        </div>
      </div>
      {/* Recent activity */}
      <div className="px-5 pt-2 pb-2">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg font-semibold">▼</span>
          <span className="text-base font-semibold">Recent activity</span>
        </div>
        <div className="flex flex-col items-center text-center text-gray-400 py-4">
          <Users className="w-10 h-10 mb-2" />
          <span className="text-base">Your recent activity will appear here</span>
        </div>
      </div>
      {/* Spacer */}
      <div className="flex-1" />
      {/* Footer: Extension info */}
      <div
        className="flex items-center gap-3 px-5 py-4 border-t"
        style={{
          borderTop: "1px solid #d1d5db",
          background: "#f7f7f7",
        }}
      >
        <Phone className="w-5 h-5 text-black" />
        <div>
          <div className="font-bold text-base text-black">Ext. {ext}</div>
          <div className="text-sm text-gray-500">{number}</div>
        </div>
      </div>
    </aside>
  );
}