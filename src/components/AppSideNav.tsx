import React from "react";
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
import { Link, useLocation, useNavigate } from "react-router-dom";

const NAV_ITEMS = [
  {
    label: "Phone",
    icon: <Phone className="w-6 h-6" />,
    activeIcon: <Phone className="w-6 h-6 text-[#1a7f4e]" />,
    key: "phone",
  },
  {
    label: "Inbox",
    icon: <Inbox className="w-6 h-6" />,
    key: "inbox",
  },
  {
    label: "Meetings",
    icon: <Video className="w-6 h-6" />,
    key: "meetings",
  },
  {
    label: "Engage",
    icon: <Waves className="w-6 h-6" />,
    key: "engage",
  },
  {
    label: "Contacts",
    icon: <Users className="w-6 h-6" />,
    key: "contacts",
  },
  {
    label: "Contact Center",
    icon: <Headphones className="w-6 h-6" />,
    key: "contact-center",
  },
  {
    label: "Webinars",
    icon: <Megaphone className="w-6 h-6" />,
    key: "webinars",
  },
  {
    label: "Analytics",
    icon: <LineChart className="w-6 h-6" />,
    key: "analytics",
  },
];

function NineDotMenuIcon({ className = "w-6 h-6" }: { className?: string }) {
  // 3x3 grid of dots
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <circle
            key={row * 3 + col}
            cx={6 + col * 6}
            cy={6 + row * 6}
            r={1.2}
            fill="white"
          />
        ))
      )}
    </svg>
  );
}

export function AppSideNav() {
  const [expanded, setExpanded] = React.useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  // Determine active tab from the current route
  // /app or /app/ -> default to "phone"
  // /app/{tab-key}
  let activeKey = "phone";
  const match = location.pathname.match(/^\/app\/([^/]+)/);
  if (match && NAV_ITEMS.some(item => item.key === match[1])) {
    activeKey = match[1];
  }

  return (
    <nav
      className={`flex flex-col bg-black h-full transition-all duration-200 ${
        expanded ? "w-44" : "w-16"
      }`}
      style={{
        minWidth: expanded ? 176 : 64,
        height: "100vh",
        borderRadius: 0,
        boxShadow: "none",
      }}
    >
      <div className="flex flex-col flex-1 gap-0 mt-2">
        {NAV_ITEMS.map((item) => {
          const isActive = item.key === activeKey;
          const to = `/app/${item.key}`;
          if (expanded) {
            return (
              <Link
                key={item.key}
                to={to}
                className={`flex items-center mx-1.5 my-0.5 px-2 transition-colors cursor-pointer
                  ${isActive ? "bg-white rounded-lg" : "hover:bg-white/10"}
                `}
                style={{
                  minHeight: 48,
                  height: 48,
                  borderRadius: isActive ? 12 : 0,
                  boxShadow: "none",
                  textDecoration: "none",
                }}
                tabIndex={0}
              >
                <span
                  className={`flex items-center justify-center mr-2 ${
                    isActive ? "text-[#1a7f4e]" : "text-white"
                  }`}
                >
                  {isActive && item.activeIcon ? item.activeIcon : item.icon}
                </span>
                <span
                  className={`pr-2 text-[13px] font-normal tracking-tight ${
                    isActive ? "text-[#1a7f4e]" : "text-white"
                  }`}
                  style={{
                    fontWeight: 400,
                    letterSpacing: "-0.01em",
                    maxWidth: 90,
                    lineHeight: "1.2",
                    display: "block",
                  }}
                >
                  {item.label}
                </span>
              </Link>
            );
          } else {
            return (
              <Link
                key={item.key}
                to={to}
                className={`flex items-center justify-center mx-1.5 my-0.5 p-0 transition-colors cursor-pointer
                  ${isActive ? "bg-white rounded-lg" : "hover:bg-white/10"}
                `}
                style={{
                  minHeight: 48,
                  height: 48,
                  width: 48,
                  borderRadius: isActive ? 12 : 0,
                  boxShadow: "none",
                  textDecoration: "none",
                }}
                tabIndex={0}
                title={item.label}
              >
                <span
                  className={`flex items-center justify-center ${
                    isActive ? "text-[#1a7f4e]" : "text-white"
                  }`}
                >
                  {isActive && item.activeIcon ? item.activeIcon : item.icon}
                </span>
              </Link>
            );
          }
        })}
        <div className="flex-1" />
        {/* 9-dot menu */}
        <button
          className="flex items-center justify-center w-12 h-12 mx-auto mb-1 rounded-none hover:bg-white/10 transition"
          aria-label="App menu"
          tabIndex={0}
          style={{
            borderRadius: 0,
            boxShadow: "none",
            background: "transparent",
          }}
        >
          <NineDotMenuIcon className="w-6 h-6" />
        </button>
        {/* Collapse button at the very bottom */}
        <button
          className={`flex items-center w-full h-12 px-0 justify-center hover:bg-white/10 transition`}
          onClick={() => setExpanded((v) => !v)}
          aria-label="Collapse"
          style={{
            borderRadius: 0,
            boxShadow: "none",
            background: "transparent",
          }}
        >
          <span className="flex items-center justify-center">
            {expanded ? (
              <ChevronLeft className="w-6 h-6 text-white" />
            ) : (
              <ChevronRight className="w-6 h-6 text-white" />
            )}
          </span>
          {expanded && (
            <span className="ml-2 text-white font-normal text-[15px]">Collapse</span>
          )}
        </button>
      </div>
    </nav>
  );
}