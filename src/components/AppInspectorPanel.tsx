import React from "react";
import { Phone, Voicemail, Printer, Users, Grid3x3 } from "lucide-react";

type AppInspectorPanelProps = {
  tab?: "phone" | string;
  ext?: string;
  number?: string;
};

export function AppInspectorPanel({ tab = "phone", ext = "1022", number = "+1 438-700-6367" }: AppInspectorPanelProps) {
  if (tab !== "phone") {
    // Empty panel with light gray background for all other tabs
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
      />
    );
  }

  // Only Phone tab for now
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
      <div className="pt-6 pb-2">
        <h2 className="font-bold text-lg mb-5 pl-2">Phone</h2>
        {/* Centered, nearly full-width Dial button with 5px space on each side, aligned with title */}
        <div className="pl-2" style={{ width: "100%", display: "flex", justifyContent: "center" }}>
          <button
            className="flex items-center justify-center bg-black text-white font-semibold transition hover:bg-gray-900"
            style={{
              width: "calc(100% - 15px)", // 5px margin + 10px right
              marginLeft: 0,
              marginRight: 5,
              minWidth: 0,
              height: 32,
              fontSize: 13,
              gap: 4,
              lineHeight: 1.1,
              marginBottom: 28,
              borderRadius: 5,
              paddingLeft: 0,
              paddingRight: 0,
            }}
            type="button"
          >
            <Grid3x3 className="w-6 h-6 mr-2" />
            <span>Dial</span>
          </button>
        </div>
      </div>
      {/* Section: Calls/Voicemails/Fax */}
      <div>
        <div className="flex items-center gap-2 px-0">
          <button className="flex items-center gap-2 w-full px-5 py-3 bg-[#4b9b6a] text-white font-semibold text-base" style={{ borderRadius: 0 }}>
            <Phone className="w-5 h-5 mr-2" />
            Calls
          </button>
        </div>
        <div className="flex items-center gap-2 px-0">
          <button className="flex items-center gap-2 w-full px-5 py-3 bg-transparent text-[#4b9b6a] font-semibold text-base" style={{ borderRadius: 0 }}>
            <Voicemail className="w-5 h-5 mr-2" />
            Voicemails
          </button>
        </div>
        <div className="flex items-center gap-2 px-0">
          <button className="flex items-center gap-2 w-full px-5 py-3 bg-transparent text-[#4b9b6a] font-semibold text-base" style={{ borderRadius: 0 }}>
            <Printer className="w-5 h-5 mr-2" />
            Fax
          </button>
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
      {/* Footer: Extension info (white background) */}
      <div
        className="flex items-center gap-3 px-5 py-4 border-t"
        style={{
          borderTop: "1px solid #d1d5db",
          background: "#fff",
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