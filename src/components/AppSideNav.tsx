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
import { NavLink, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  {
    label: "Phone",
    icon: <Phone className="w-6 h-6" />,
    activeIcon: <Phone className="w-6 h-6 text-[#1a7f4e]" />,
    key: "phone",
    to: "/app",
    match: /^\/app\/?$/,
  },
  {
    label: "Inbox",
    icon: <Inbox className="w-6 h-6" />,
    key: "inbox",
    to: "/app/inbox",
    match: /^\/app\/inbox/,
  },
  {
    label: "Meetings",
    icon: <Video className="w-6 h-6" />,
    key: "meetings",
    to: "/app/meetings",
    match: /^\/app\/meetings/,
  },
  {
    label: "Engage",
    icon: <Waves className="w-6 h-6" />,
    key: "engage",
    to: "/app/engage",
    match: /^\/app\/engage/,
  },
  {
    label: "Contacts",
    icon: <Users className="w-6 h-6" />,
    key: "contacts",
    to: "/app/contacts",
    match: /^\/app\/contacts/,
  },
  {
    label: "Contact Center",
    icon: <Headphones className="w-6 h-6" />,
    key: "contact-center",
    to: "/app/contact-center",
    match: /^\/app\/contact-center/,
  },
  {
    label: "Webinars",
    icon: <Megaphone className="w-6 h-6" />,
    key: "webinars",
    to: "/app/webinars",
    match: /^\/app\/webinars/,
  },
  {
    label: "Analytics",
    icon: <LineChart className="w-6 h-6" />,
    key: "analytics",
    to: "/app/analytics",
    match: /^\/app\/analytics/,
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

// "Administration" now links to "/"
const NINE_DOT_MENU_ITEMS = [
  { label: "GoTo Meeting", href: "#" },
  { label: "GoTo Webinar", href: "#" },
  { label: "Administration", href: "/" },
  { label: "Analytics", href: "#" },
  { label: "Integrations", href: "#" },
  { label: "Web", href: "/app" },
];

export function AppSideNav() {
  const [expanded, setExpanded] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Helper: determine if a nav item is active based on current path
  function isActive(item: typeof NAV_ITEMS[number]) {
    return item.match.test(location.pathname);
  }

  return (
    <nav
      className={`flex flex-col bg-black transition-all duration-200 ${
        expanded ? "w-44" : "w-16"
      }`}
      style={{
        minWidth: expanded ? 176 : 64,
        height: "calc(100vh - 46px)",
        borderRadius: 0,
        boxShadow: "none",
      }}
    >
      <div className="flex flex-col flex-1 gap-0 mt-2">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item);
          if (expanded) {
            return (
              <NavLink
                key={item.key}
                to={item.to}
                end={item.key === "phone"}
                className={({ isActive: navActive }) =>
                  [
                    "flex items-center mx-1.5 my-0.5 px-2 transition-colors cursor-pointer",
                    (active || navActive) ? "bg-white rounded-lg" : "hover:bg-white/10",
                  ].join(" ")
                }
                style={{
                  minHeight: 48,
                  height: 48,
                  borderRadius: active ? 12 : 0,
                  boxShadow: "none",
                  textDecoration: "none",
                }}
                tabIndex={0}
              >
                <span
                  className={`flex items-center justify-center mr-2 ${
                    active ? "text-[#1a7f4e]" : "text-white"
                  }`}
                >
                  {active && item.activeIcon ? item.activeIcon : item.icon}
                </span>
                <span
                  className={`pr-2 text-[13px] font-normal tracking-tight ${
                    active ? "text-[#1a7f4e]" : "text-white"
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
              </NavLink>
            );
          } else {
            return (
              <NavLink
                key={item.key}
                to={item.to}
                end={item.key === "phone"}
                className={({ isActive: navActive }) =>
                  [
                    "flex items-center justify-center mx-1.5 my-0.5 p-0 transition-colors cursor-pointer",
                    (active || navActive) ? "bg-white rounded-lg" : "hover:bg-white/10",
                  ].join(" ")
                }
                style={{
                  minHeight: 48,
                  height: 48,
                  width: 48,
                  borderRadius: active ? 12 : 0,
                  boxShadow: "none",
                  textDecoration: "none",
                }}
                title={item.label}
                tabIndex={0}
              >
                <span
                  className={`flex items-center justify-center ${
                    active ? "text-[#1a7f4e]" : "text-white"
                  }`}
                >
                  {active && item.activeIcon ? item.activeIcon : item.icon}
                </span>
              </NavLink>
            );
          }
        })}
        <div className="flex-1" />
        {/* 9-dot menu */}
        <div className="relative">
          <button
            className="flex items-center justify-center w-12 h-12 mx-auto mb-1 rounded-none hover:bg-white/10 transition"
            aria-label="App menu"
            tabIndex={0}
            style={{
              borderRadius: 0,
              boxShadow: "none",
              background: "transparent",
            }}
            onClick={() => setMenuOpen((v) => !v)}
            onBlur={() => setTimeout(() => setMenuOpen(false), 120)}
          >
            <NineDotMenuIcon className="w-6 h-6" />
          </button>
          {menuOpen && (
            <div
              className="absolute left-1/2 bottom-14 z-50 bg-white rounded-2xl shadow-2xl border border-gray-100"
              style={{
                minWidth: 180,
                maxWidth: 240,
                width: 200,
                transform: "translateX(-50%)",
                padding: 0,
                overflow: "hidden",
              }}
              tabIndex={-1}
              role="menu"
            >
              {NINE_DOT_MENU_ITEMS.map((item) =>
                item.href && item.href.startsWith("/") ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block w-full text-left px-5 py-3 text-base font-normal text-black transition-colors hover:bg-gray-100 focus:bg-gray-100"
                    style={{
                      background: "none",
                      border: "none",
                      outline: "none",
                      cursor: "pointer",
                      fontSize: 15,
                      fontWeight: 400,
                      letterSpacing: 0,
                      borderRadius: 0,
                      textDecoration: "none",
                      display: "block",
                    }}
                    tabIndex={0}
                    onClick={e => {
                      setMenuOpen(false);
                      // Use window.location for full navigation
                      window.location.href = item.href;
                    }}
                  >
                    {item.label}
                  </a>
                ) : (
                  <button
                    key={item.label}
                    className="block w-full text-left px-5 py-3 text-base font-normal text-black transition-colors hover:bg-gray-100 focus:bg-gray-100"
                    style={{
                      background: "none",
                      border: "none",
                      outline: "none",
                      cursor: "pointer",
                      fontSize: 15,
                      fontWeight: 400,
                      letterSpacing: 0,
                      borderRadius: 0,
                      display: "block",
                    }}
                    tabIndex={0}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </button>
                )
              )}
            </div>
          )}
        </div>
        {/* Collapse button at the very bottom */}
        <button
          className={`
            flex items-center relative w-full h-12 px-0
            transition-colors
            hover:bg-white/10
            group
          `}
          onClick={() => setExpanded((v) => !v)}
          aria-label="Collapse"
          style={{
            borderRadius: 0,
            boxShadow: "none",
            background: "transparent",
            minHeight: 48,
            paddingLeft: expanded ? 8 : 0,
            paddingRight: expanded ? 8 : 0,
          }}
        >
          {/* Arrow left, always left-aligned */}
          <span
            className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center"
            style={{
              minWidth: 24,
              justifyContent: "flex-start",
            }}
          >
            {expanded ? (
              <ChevronLeft className="w-6 h-6 text-white" />
            ) : (
              <ChevronRight className="w-6 h-6 text-white" />
            )}
          </span>
          {/* Centered text (only when expanded) */}
          {expanded && (
            <span
              className="w-full text-white font-normal text-[15px] text-center"
              style={{
                margin: "0 auto",
                pointerEvents: "none",
                fontWeight: 400,
                letterSpacing: "-0.01em",
              }}
            >
              Collapse
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}