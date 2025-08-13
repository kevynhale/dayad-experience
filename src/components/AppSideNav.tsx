import React, { useState, useRef, useLayoutEffect } from "react";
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

// Updated menu items to match screenshot order
const NINE_DOT_MENU_ITEMS = [
  { label: "Administration", href: "/" },
  { label: "Analytics", href: "#" },
  { label: "Web", href: "/app" },
  { label: "Billing", href: "#" },
  { label: "GoToMeeting", href: "#" },
  { label: "Integrations", href: "#" },
  { label: "GoToWebinar", href: "#" },
];

export function AppSideNav() {
  const [expanded, setExpanded] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const [menuPos, setMenuPos] = useState<{ top: number; left: number } | null>(null);

  // Helper: determine if a nav item is active based on current path
  function isActive(item: typeof NAV_ITEMS[number]) {
    return item.match.test(location.pathname);
  }

  // Position the menu to the right of the button, vertically centered
  useLayoutEffect(() => {
    if (menuOpen && menuBtnRef.current) {
      const rect = menuBtnRef.current.getBoundingClientRect();
      setMenuPos({
        top: rect.top + rect.height / 2,
        left: rect.right + 8,
      });
    }
  }, [menuOpen]);

  // Handle click outside to close menu
  React.useEffect(() => {
    if (!menuOpen) return;
    function handle(e: MouseEvent) {
      if (
        menuBtnRef.current &&
        !menuBtnRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    }
    window.addEventListener("mousedown", handle);
    return () => window.removeEventListener("mousedown", handle);
  }, [menuOpen]);

  // For keyboard accessibility: close on Escape
  React.useEffect(() => {
    if (!menuOpen) return;
    function handle(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [menuOpen]);

  // Track hovered menu item for hover state
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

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
            ref={menuBtnRef}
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
          {menuOpen && menuPos && (
            <div
              className="fixed z-50"
              style={{
                top: menuPos.top - 32, // vertically center menu (7 items * 44px / 2)
                left: menuPos.left,
                minWidth: 220,
                maxWidth: 260,
                width: 240,
                background: "transparent",
                pointerEvents: "auto",
              }}
              tabIndex={-1}
              role="menu"
            >
              {/* Arrow pointer */}
              <div
                style={{
                  position: "absolute",
                  left: -14,
                  top: 40,
                  width: 18,
                  height: 24,
                  zIndex: 2,
                  pointerEvents: "none",
                }}
              >
                <svg width="18" height="24" viewBox="0 0 18 24" fill="none">
                  <path
                    d="M18 12c-7 0-12-6-12-12v24c0-6 5-12 12-12z"
                    fill="#fff"
                    style={{ filter: "drop-shadow(0 2px 8px rgba(60,60,60,0.10))" }}
                  />
                  <path
                    d="M18 12c-7 0-12-6-12-12v24c0-6 5-12 12-12z"
                    fill="#fff"
                  />
                </svg>
              </div>
              {/* Menu */}
              <div
                className="rounded-2xl shadow-2xl border border-gray-100"
                style={{
                  background: "#fff",
                  boxShadow: "0 8px 32px 0 rgba(60,60,60,0.18), 0 1.5px 4px 0 rgba(60,60,60,0.08)",
                  borderRadius: 16,
                  padding: 0,
                  overflow: "hidden",
                  minWidth: 220,
                  maxWidth: 260,
                  width: 240,
                }}
              >
                {NINE_DOT_MENU_ITEMS.map((item, idx) =>
                  item.href && item.href.startsWith("/") ? (
                    <a
                      key={item.label}
                      href={item.href}
                      className={`block w-full text-left px-6 py-3 text-[17px] font-normal text-black transition-colors
                        ${hoveredIdx === idx ? "bg-gray-100" : ""}
                      `}
                      style={{
                        background: hoveredIdx === idx ? "#f5f6f7" : "transparent",
                        border: "none",
                        outline: "none",
                        cursor: "pointer",
                        fontSize: 17,
                        fontWeight: 400,
                        letterSpacing: 0,
                        borderRadius: 0,
                        textDecoration: "none",
                        display: "block",
                        minHeight: 44,
                      }}
                      tabIndex={0}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      onClick={e => {
                        setMenuOpen(false);
                        window.location.href = item.href;
                      }}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <button
                      key={item.label}
                      className={`block w-full text-left px-6 py-3 text-[17px] font-normal text-black transition-colors
                        ${hoveredIdx === idx ? "bg-gray-100" : ""}
                      `}
                      style={{
                        background: hoveredIdx === idx ? "#f5f6f7" : "transparent",
                        border: "none",
                        outline: "none",
                        cursor: "pointer",
                        fontSize: 17,
                        fontWeight: 400,
                        letterSpacing: 0,
                        borderRadius: 0,
                        display: "block",
                        minHeight: 44,
                      }}
                      tabIndex={0}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </button>
                  )
                )}
              </div>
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