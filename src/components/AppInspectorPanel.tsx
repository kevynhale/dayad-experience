import React, { useState } from "react";
import { Phone, Voicemail, Printer, Users, Grid3x3 } from "lucide-react";

type AppInspectorPanelProps = {
  tab?: "phone" | string;
  ext?: string;
  number?: string;
};

const TABS = [
  { key: "calls", label: "Calls", icon: Phone },
  { key: "voicemails", label: "Voicemails", icon: Voicemail },
  { key: "fax", label: "Fax", icon: Printer },
];

export function AppInspectorPanel({
  tab = "phone",
  ext = "1022",
  number = "+1 438-700-6367",
}: AppInspectorPanelProps) {
  // Track selected subpage tab
  const [selectedTab, setSelectedTab] = useState<"calls" | "voicemails" | "fax">("calls");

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
      {/* Tab selector */}
      <div className="flex gap-0 px-2 pt-4 pb-2">
        {TABS.map((tabItem, idx) => {
          const selected = selectedTab === tabItem.key;
          return (
            <button
              key={tabItem.key}
              className={`flex-1 flex items-center justify-center font-medium text-sm transition
                ${selected
                  ? "bg-black text-white"
                  : "bg-transparent text-black hover:bg-gray-200"
                }
                ${idx === 0 ? "rounded-l-lg" : ""}
                ${idx === TABS.length - 1 ? "rounded-r-lg" : ""}
                border border-gray-200
                `}
              style={{
                minHeight: 32,
                padding: "0 0.5rem",
                borderRight: idx < TABS.length - 1 ? "none" : undefined,
                borderLeft: idx > 0 ? "none" : undefined,
              }}
              onClick={() => setSelectedTab(tabItem.key as any)}
              type="button"
              aria-pressed={selected}
            >
              <tabItem.icon className="w-4 h-4 mr-1" />
              {tabItem.label}
            </button>
          );
        })}
      </div>
      {/* Header */}
      <div className="px-3 pt-3 pb-1">
        <h2 className="text-lg font-bold mb-2">Phone</h2>
        {/* Smaller Dial button */}
        <button
          className="w-full flex items-center justify-center bg-black text-white font-semibold rounded-md mb-3 transition hover:bg-gray-900"
          style={{
            minHeight: 32,
            fontSize: 14,
            padding: "0.25rem 0.5rem",
            marginLeft: 0,
            marginRight: 0,
          }}
          type="button"
        >
          <Grid3x3 className="w-4 h-4 mr-1" />
          <span>Dial</span>
        </button>
      </div>
      {/* Main content area (shows which tab is selected) */}
      <div className="px-3 pb-2">
        <div className="text-xs text-gray-500 mb-2">
          {selectedTab === "calls" && "Calls content goes here."}
          {selectedTab === "voicemails" && "Voicemails content goes here."}
          {selectedTab === "fax" && "Fax content goes here."}
        </div>
      </div>
      {/* Favorites */}
      <div className="px-5 pt-4 pb-2">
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