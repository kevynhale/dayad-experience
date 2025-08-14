import React, { useState, useEffect } from "react";
import { Phone, Voicemail, Printer, Users, Grid3x3, ChevronDown, ChevronRight } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { Call, default as randomCalls } from "./CallList";
import { Voicemail as VoicemailType, default as randomVoicemails } from "./VoicemailList";

// Helper to generate random calls and voicemails
function getRandomCalls(): Call[] {
  // randomCalls is a function that returns a Call[] (see CallList.tsx)
  return randomCalls();
}
function getRandomVoicemails(): VoicemailType[] {
  // randomVoicemails is a function that returns a Voicemail[] (see VoicemailList.tsx)
  return randomVoicemails();
}

type AppInspectorPanelProps = {
  tab?: "phone" | string;
  ext?: string;
  number?: string;
};

const PHONE_TABS = [
  { key: "calls", label: "Calls", icon: Phone, path: "/app/phone" },
  { key: "voicemails", label: "Voicemails", icon: Voicemail, path: "/app/phone/voicemails" },
  { key: "fax", label: "Fax", icon: Printer, path: "/app/phone/fax" },
];

const LIGHT_GREEN = "#e6f4ed";
const DARK_GREEN = "#1b8756";
const WHITE = "#fff";

function UnreadBadge({ count, selected }: { count: number; selected: boolean }) {
  if (!count) return null;
  return (
    <span
      className={`ml-2 flex items-center justify-center rounded-full font-semibold`}
      style={{
        minWidth: 22,
        height: 22,
        fontSize: 13,
        background: selected ? "#fff" : "#f3f4f6",
        color: "#6b7280",
        padding: "0 8px",
        lineHeight: "22px",
        border: "none",
        boxShadow: "none",
        fontWeight: 600,
      }}
      aria-label={`${count} unread`}
    >
      {count}
    </span>
  );
}

export function AppInspectorPanel({ tab = "phone", ext = "1022", number = "+1 438-700-6367" }: AppInspectorPanelProps) {
  const location = useLocation();

  // Only show for phone tab
  if (tab !== "phone") {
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

  // Determine which tab is active
  const getSelectedTab = (pathname: string) => {
    if (pathname.startsWith("/app/phone/voicemails")) return "voicemails";
    if (pathname.startsWith("/app/phone/fax")) return "fax";
    return "calls";
  };
  const selectedTab = getSelectedTab(location.pathname);

  // Handler for Dial button popout (centered)
  function handleDialPopout(e: React.MouseEvent) {
    e.preventDefault();
    const width = 340;
    const height = 600;
    // Get the current window's position and size
    const dualScreenLeft = window.screenLeft !== undefined ? window.screenLeft : window.screenX;
    const dualScreenTop = window.screenTop !== undefined ? window.screenTop : window.screenY;
    const w = window.innerWidth || document.documentElement.clientWidth || screen.width;
    const h = window.innerHeight || document.documentElement.clientHeight || screen.height;
    const left = dualScreenLeft + Math.max(0, (w - width) / 2);
    const top = dualScreenTop + Math.max(0, (h - height) / 2);
    window.open(
      "/softphone",
      "softphone",
      `width=${width},height=${height},left=${left},top=${top},menubar=no,toolbar=no,status=no,scrollbars=no,resizable=yes`
    );
  }

  // Collapsible state for Favorites and Recent activity
  const [favoritesOpen, setFavoritesOpen] = useState(true);
  const [recentOpen, setRecentOpen] = useState(true);

  // Unread counts state
  const [unreadCounts, setUnreadCounts] = useState<{ calls: number; voicemails: number; fax: number }>({
    calls: 0,
    voicemails: 0,
    fax: 0,
  });

  useEffect(() => {
    // Generate random calls and voicemails on mount
    const calls = getRandomCalls();
    const voicemails = getRandomVoicemails();
    // For demo, let's say fax shares the same unread count as voicemails (or set to 0 if you want)
    // If you want fax to have its own logic, you can add a similar generator
    setUnreadCounts({
      calls: calls.filter(c => c.unread).length,
      voicemails: voicemails.filter(vm => vm.unread).length,
      fax: 0, // Set to 0 unless you have a fax unread generator
    });
  }, []);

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
        {/* Dial button fills container, aligned with title, with matching left/right padding */}
        <div className="pl-2 pr-2" style={{ width: "100%", display: "flex", justifyContent: "center" }}>
          <button
            className="flex items-center justify-center bg-black text-white font-semibold transition hover:bg-gray-900 w-full"
            style={{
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
            onClick={handleDialPopout}
          >
            <Grid3x3 className="w-6 h-6 mr-2" />
            <span>Dial</span>
          </button>
        </div>
      </div>
      {/* Section: Calls/Voicemails/Fax as tabs */}
      <div>
        <nav className="flex flex-col">
          {PHONE_TABS.map(tabItem => {
            const active =
              (tabItem.key === "calls" && selectedTab === "calls" && location.pathname === "/app/phone") ||
              (tabItem.key !== "calls" && location.pathname.startsWith(tabItem.path));
            const unread =
              tabItem.key === "calls"
                ? unreadCounts.calls
                : tabItem.key === "voicemails"
                ? unreadCounts.voicemails
                : unreadCounts.fax;
            return (
              <NavLink
                key={tabItem.key}
                to={tabItem.path}
                end={tabItem.key === "calls"}
                className={({ isActive }) =>
                  [
                    "flex items-center gap-2 w-full px-4 transition-colors relative",
                    (active || isActive)
                      ? "bg-[#4b9b6a] text-white"
                      : "bg-transparent text-black hover:bg-[#e6f4ed]",
                  ].join(" ")
                }
                style={{
                  borderRadius: 0,
                  minHeight: 33,
                  height: 33,
                  fontWeight: 700,
                  fontSize: 15,
                  textDecoration: "none",
                  cursor: "pointer",
                  paddingTop: 0,
                  paddingBottom: 0,
                  marginBottom: 0,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {/* Icon in larger box */}
                <span
                  className="flex items-center justify-center rounded"
                  style={{
                    width: 25,
                    height: 25,
                    background: active ? WHITE : LIGHT_GREEN,
                    marginRight: 3,
                    transition: "background 0.15s",
                  }}
                >
                  <tabItem.icon
                    className="w-4 h-4"
                    color={DARK_GREEN}
                    style={{
                      display: "block",
                    }}
                    strokeWidth={2.2}
                  />
                </span>
                <span
                  style={{
                    color: (active) ? "#fff" : "#111",
                    fontWeight: 700,
                    fontSize: 15,
                    letterSpacing: 0,
                  }}
                >
                  {tabItem.label}
                </span>
                {/* Unread badge */}
                <span className="flex-1" />
                <UnreadBadge count={unread} selected={active || false} />
              </NavLink>
            );
          })}
        </nav>
      </div>
      {/* Favorites */}
      <div className="px-0 pt-6 pb-2">
        <button
          className="flex items-center gap-2 w-full px-4 py-0 bg-transparent border-0 focus:outline-none"
          style={{
            minHeight: 33,
            fontWeight: 700,
            fontSize: 15,
            textAlign: "left",
            cursor: "pointer",
            background: "none",
          }}
          onClick={() => setFavoritesOpen((v) => !v)}
          aria-expanded={favoritesOpen}
          type="button"
        >
          {favoritesOpen ? (
            <ChevronDown className="w-5 h-5 text-gray-700" />
          ) : (
            <ChevronRight className="w-5 h-5 text-gray-700" />
          )}
          <span>Favorites</span>
        </button>
        {favoritesOpen && (
          <div className="flex flex-col items-center text-center text-gray-400 py-4">
            <Users className="w-10 h-10 mb-2" />
            <span className="text-base">Your favorite contacts will appear here</span>
          </div>
        )}
      </div>
      {/* Recent activity */}
      <div className="px-0 pt-2 pb-2">
        <button
          className="flex items-center gap-2 w-full px-4 py-0 bg-transparent border-0 focus:outline-none"
          style={{
            minHeight: 33,
            fontWeight: 700,
            fontSize: 15,
            textAlign: "left",
            cursor: "pointer",
            background: "none",
          }}
          onClick={() => setRecentOpen((v) => !v)}
          aria-expanded={recentOpen}
          type="button"
        >
          {recentOpen ? (
            <ChevronDown className="w-5 h-5 text-gray-700" />
          ) : (
            <ChevronRight className="w-5 h-5 text-gray-700" />
          )}
          <span>Recent activity</span>
        </button>
        {recentOpen && (
          <div className="flex flex-col items-center text-center text-gray-400 py-4">
            <Users className="w-10 h-10 mb-2" />
            <span className="text-base">Your recent activity will appear here</span>
          </div>
        )}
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