import React, { useState } from "react";
import {
  Phone,
  Inbox,
  Video,
  Waves,
  Users,
  Headphones,
  Megaphone,
  LineChart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const NAV_ITEMS = [
  {
    label: "Phone",
    icon: <Phone className="w-7 h-7" />,
    activeIcon: <Phone className="w-7 h-7 text-[#1a7f4e]" />,
    key: "phone",
  },
  {
    label: "Inbox",
    icon: <Inbox className="w-7 h-7" />,
    key: "inbox",
  },
  {
    label: "Meetings",
    icon: <Video className="w-7 h-7" />,
    key: "meetings",
  },
  {
    label: "Engage",
    icon: <Waves className="w-7 h-7" />,
    key: "engage",
  },
  {
    label: "Contacts",
    icon: <Users className="w-7 h-7" />,
    key: "contacts",
  },
  {
    label: "Contact Center",
    icon: <Headphones className="w-7 h-7" />,
    key: "contact-center",
  },
  {
    label: "Webinars",
    icon: <Megaphone className="w-7 h-7" />,
    key: "webinars",
  },
  {
    label: "Analytics",
    icon: <LineChart className="w-7 h-7" />,
    key: "analytics",
  },
];

function NineDotMenuIcon({ className = "w-7 h-7" }: { className?: string }) {
  // 3x3 grid of dots
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <circle
            key={row * 3 + col}
            cx={6 + col * 6}
            cy={6 + row * 6}
            r={1.3}
            fill="white"
          />
        ))
      )}
    </svg>
  );
}

export function AppSideNav() {
  const [expanded, setExpanded] = useState(true);
  // For demo, Phone is always active
  const activeKey = "phone";

  return (
    <nav
      className={`flex flex-col bg-black h-screen transition-all duration-200 ${
        expanded ? "w-44" : "w-16"
      }`}
      style={{
        minWidth: expanded ? 176 : 64,
        borderTopRightRadius: 18,
        borderBottomRightRadius: 18,
        boxShadow: "0 2px 16px 0 rgba(60,60,60,0.08)",
      }}
    >
      <div className="flex flex-col flex-1 gap-1 mt-4">
        {NAV_ITEMS.map((item, idx) => {
          const isActive = item.key === activeKey;
          if (expanded) {
            return (
              <div
                key={item.key}
                className={`flex items-center mx-3 my-1 px-2 py-1.5 rounded-2xl cursor-pointer transition
                  ${isActive ? "bg-white" : "hover:bg-white/10"}
                `}
                style={{
                  minHeight: 56,
                  marginBottom: idx === 0 ? 16 : 0,
                  marginTop: idx === 0 ? 0 : 0,
                  ...(isActive
                    ? {
                        boxShadow: "0 2px 8px 0 rgba(60,60,60,0.10)",
                        borderRadius: 18,
                      }
                    : {}),
                }}
              >
                <span
                  className={`flex items-center justify-center mr-3 ${
                    isActive ? "text-[#1a7f4e]" : "text-white"
                  }`}
                >
                  {isActive && item.activeIcon ? item.activeIcon : item.icon}
                </span>
                <span
                  className={`text-base font-semibold ${
                    isActive ? "text-[#1a7f4e]" : "text-white"
                  }`}
                  style={{
                    fontWeight: isActive ? 700 : 500,
                  }}
                >
                  {item.label}
                </span>
              </div>
            );
          } else {
            return (
              <div
                key={item.key}
                className={`flex items-center justify-center mx-1.5 my-1 p-0 rounded-2xl cursor-pointer transition
                  ${isActive ? "bg-white" : "hover:bg-white/10"}
                `}
                style={{
                  minHeight: 56,
                  width: 48,
                  marginBottom: idx === 0 ? 16 : 0,
                  marginTop: idx === 0 ? 0 : 0,
                  ...(isActive
                    ? {
                        boxShadow: "0 2px 8px 0 rgba(60,60,60,0.10)",
                        borderRadius: 18,
                      }
                    : {}),
                }}
                title={item.label}
              >
                <span
                  className={`flex items-center justify-center ${
                    isActive ? "text-[#1a7f4e]" : "text-white"
                  }`}
                >
                  {isActive && item.activeIcon ? item.activeIcon : item.icon}
                </span>
              </div>
            );
          }
        })}
        <div className="flex-1" />
      </div>
      {/* 9-dot menu and collapse */}
      <div className="flex flex-col items-center mb-6 gap-2">
        <button
          className="flex items-center justify-center w-12 h-12 rounded-lg hover:bg-white/10 transition mb-2"
          aria-label="App menu"
          tabIndex={0}
        >
          <NineDotMenuIcon className="w-7 h-7" />
        </button>
        <button
          className={`flex items-center ${expanded ? "w-full px-4" : "justify-center w-12"} h-12 rounded-2xl hover:bg-white/10 transition`}
          onClick={() => setExpanded((v) => !v)}
          aria-label="Collapse"
        >
          <span className="flex items-center justify-center">
            {expanded ? (
              <ChevronLeft className="w-6 h-6 text-white" />
            ) : (
              <ChevronRight className="w-6 h-6 text-white" />
            )}
          </span>
          {expanded && (
            <span className="ml-2 text-white font-bold text-base">Collapse</span>
          )}
        </button>
      </div>
    </nav>
  );
}