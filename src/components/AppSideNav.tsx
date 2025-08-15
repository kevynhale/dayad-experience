import React, { useState, useRef, useLayoutEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PhoneNavIcon } from "./nav-icons/PhoneNavIcon";
import { InboxNavIcon } from "./nav-icons/InboxNavIcon";
import { MeetingsNavIcon } from "./nav-icons/MeetingsNavIcon";
import { ContactsNavIcon } from "./nav-icons/ContactsNavIcon";
import { ContactCenterNavIcon } from "./nav-icons/ContactCenterNavIcon";
import { WebinarsNavIcon } from "./nav-icons/WebinarsNavIcon";
import { AnalyticsNavIcon } from "./nav-icons/AnalyticsNavIcon";

const GOTO_GREEN = "#1b8756";

function NineDotMenuIcon({ className = "w-6 h-6" }: { className?: string }) {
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
  const [expanded, setExpanded] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const [menuPos, setMenuPos] = useState<{ bottom: number; left: number } | null>(null);
  const { t } = useTranslation();

  const NAV_ITEMS = [
    {
      label: t('appNav.phone'),
      icon: PhoneNavIcon,
      key: "phone",
      to: "/app/phone",
      match: /^\/app(\/phone.*)?$/,
      unread: 1,
    },
    {
      label: t('appNav.inbox'),
      icon: InboxNavIcon,
      key: "inbox",
      to: "/app/inbox",
      match: /^\/app\/inbox/,
      unread: 8,
    },
    {
      label: t('appNav.meetings'),
      icon: MeetingsNavIcon,
      key: "meetings",
      to: "/app/meetings",
      match: /^\/app\/meetings/,
    },
    {
      label: t('appNav.contacts'),
      icon: ContactsNavIcon,
      key: "contacts",
      to: "/app/contacts",
      match: /^\/app\/contacts/,
    },
    {
      label: t('appNav.contactCenter'),
      icon: ContactCenterNavIcon,
      key: "contact-center",
      to: "/app/contact-center",
      match: /^\/app\/contact-center/,
    },
    {
      label: t('appNav.webinars'),
      icon: WebinarsNavIcon,
      key: "webinars",
      to: "/app/webinars",
      match: /^\/app\/webinars/,
    },
    {
      label: t('appNav.analytics'),
      icon: AnalyticsNavIcon,
      key: "analytics",
      to: "/app/analytics",
      match: /^\/app\/analytics/,
    },
  ];

  const NINE_DOT_MENU_ITEMS = [
    { label: t('appNav.administration'), href: "/" },
    { label: t('appNav.analytics'), href: "#" },
    { label: t('appNav.web'), href: "/app" },
    { label: t('appNav.billing'), href: "#" },
    { label: t('appNav.goToMeeting'), href: "#" },
    { label: t('appNav.integrations'), href: "#" },
    { label: t('appNav.goToWebinar'), href: "#" },
  ];

  function isActive(item: typeof NAV_ITEMS[number]) {
    return item.match.test(location.pathname);
  }

  useLayoutEffect(() => {
    if (menuOpen && menuBtnRef.current) {
      const rect = menuBtnRef.current.getBoundingClientRect();
      setMenuPos({
        bottom: rect.bottom,
        left: rect.right + 8,
      });
    }
  }, [menuOpen]);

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

  React.useEffect(() => {
    if (!menuOpen) return;
    function handle(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [menuOpen]);

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const MENU_HEIGHT = 7 * 44;

  return (
    <nav
      className={`flex flex-col bg-black transition-all duration-200 ${
        expanded ? "w-36" : "w-16"
      }`}
      style={{
        minWidth: expanded ? 144 : 64,
        maxWidth: "10.25rem", // 164px
        width: expanded ? 144 : 64,
        height: "calc(100vh - 46px)",
        borderRadius: 0,
        boxShadow: "none",
      }}
    >
      <div className="flex flex-col flex-1 gap-0 mt-2">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item);
          const Icon = item.icon;
          return (
            <NavLink
              key={item.key}
              to={item.to}
              end={item.key === "phone"}
              className={({ isActive: navActive }) =>
                [
                  "flex items-center mx-1.5 my-0.5 px-2 transition-colors cursor-pointer",
                  (active || navActive) ? (expanded ? "bg-white" : "bg-white/10") : "hover:bg-white/10",
                ].join(" ")
              }
              style={{
                minHeight: 40,
                height: 40,
                borderRadius: 8,
                boxShadow: "none",
                textDecoration: "none",
                justifyContent: expanded ? 'flex-start' : 'center',
                paddingLeft: expanded ? '0.5rem' : '0',
                paddingRight: expanded ? '0.5rem' : '0',
              }}
              tabIndex={0}
            >
              <span className="flex items-center justify-center" style={{width: '24px', height: '24px', marginRight: expanded ? '0.75rem' : '0'}}>
                <Icon selected={active} />
              </span>
              {expanded && (
                <span
                  className={`pr-2 font-normal tracking-tight flex-1 ${
                    active ? "text-[#1b8756]" : "text-white"
                  }`}
                  style={{
                    fontWeight: 500,
                    letterSpacing: "-0.01em",
                    lineHeight: "1.2",
                    display: "block",
                    fontSize: "14px",
                  }}
                >
                  {item.label}
                </span>
              )}
              {item.unread && (
                <span className="flex items-center justify-center rounded-full text-white text-xs font-bold"
                  style={{
                    minWidth: 20,
                    height: 20,
                    padding: '0 6px',
                    backgroundColor: active ? '#dc2626' : 'rgba(220, 38, 38, 0.8)',
                  }}
                >
                  {item.unread}
                </span>
              )}
            </NavLink>
          );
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
                left: menuPos.left,
                top: Math.max(menuPos.bottom - MENU_HEIGHT, 8),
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
                  top: MENU_HEIGHT - 40,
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
            minHeight: 40,
            paddingLeft: expanded ? 8 : 0,
            paddingRight: expanded ? 8 : 0,
          }}
        >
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
              {t('appNav.collapse')}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}