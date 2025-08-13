import React from "react";
import { Phone, Voicemail, Printer, Users } from "lucide-react";

type AppInspectorPanelProps = {
  tab?: "phone" | string;
  ext?: string;
  number?: string;
};

export function AppInspectorPanel({ tab = "phone", ext = "1022", number = "+1 438-700-6367" }: AppInspectorPanelProps) {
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
      <div className="px-5 pt-6 pb-2">
        <h2 className="text-2xl font-bold mb-3">Phone</h2>
        {/* Tabs */}
        <div className="flex gap-2 mb-4">
          <button
            className="flex-1 rounded-l-lg rounded-r-none bg-black text-white text-base font-semibold py-2"
            style={{ borderTopLeftRadius: 8, borderBottomLeftRadius: 8, borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
          >
            Inbox
          </button>
          <button
            className="flex-1 rounded-r-lg rounded-l-none bg-white text-black text-base font-semibold py-2 border border-black border-l-0"
            style={{ borderTopRightRadius: 8, borderBottomRightRadius: 8, borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }}
          >
            Dial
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