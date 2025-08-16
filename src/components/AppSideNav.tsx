import React, { useState, useRef, useLayoutEffect, useEffect } from "react";
import {
  Users,
  UsersIcon,
  Megaphone,
  MegaphoneIcon,
  LineChart,
  LineChartIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { InboxSolidIcon } from "@/components/icons/InboxSolidIcon";
import { PhoneIcon } from "@/components/icons/PhoneIcon";
import { PhoneSolidIcon } from "@/components/icons/PhoneSolidIcon";
import { InboxIcon } from "@/components/icons/InboxIcon";
import { VideoIcon } from "@/components/icons/VideoIcon";
import { VideoSolidIcon } from "@/components/icons/VideoSolidIcon";
import { HeadphonesIcon } from "@/components/icons/HeadphonesIcon";
import { HeadphonesSolidIcon } from "@/components/icons/HeadphonesSolidIcon";
import { useIsMobile } from "@/hooks/use-mobile";
import { ContactsIconUnselected } from "./icons/ContactsIconUnselected";
import { ContactsIconSelected } from "./icons/ContactsIconSelected";
import { WebinarsIconUnselected } from "./icons/WebinarsIconUnselected";
import { WebinarsIconSelected } from "./icons/WebinarsIconSelected";
import { AnalyticsIcon } from "./icons/AnalyticsIcon";
import { useDataCustomization } from "@/context/DataCustomizationContext";
import { useUser } from "@/context/UserContext";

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
  const navigate = useNavigate();
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const menuPopoverRef = useRef<HTMLDivElement | null>(null);
  const [menuPos, setMenuPos] = useState<{ bottom: number; left: number } | null>(null);
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const { currentUser } = useUser();

  useEffect(() => {
    if (isMobile) {
      setExpanded(false);
    }
  }, [isMobile]);

  const NAV_ITEMS = [
    {
      label: t('appNav.phone'),
      icon: PhoneIcon,
      solidIcon: PhoneSolidIcon,
      key: "phone",
      to: "/app/phone",
      match: /^\/app(\/phone.*)?$/, // Match /app, /app/phone, and all /app/phone subpages
      enabled: currentUser?.capabilities.includes("Phone"),
    },
    {
      label: t('appNav.inbox'),
      icon: InboxIcon,
      solidIcon: InboxSolidIcon,
      key: "inbox",
      to: "/app/inbox",
      match: /^\/app\/inbox/,
      enabled: currentUser?.capabilities.some(c => c.includes("Customer Engagement") || c.includes("Contact Center")),
    },
    {
      label: t('appNav.meetings'),
      icon: VideoIcon,
      solidIcon: VideoSolidIcon,
      key: "meetings",
      to: "/app/meetings",
      match: /^\/app\/meetings/,
      enabled: currentUser?.capabilities.includes("Meetings"),
    },
    {
      label: t('appNav.contacts'),
      icon: ContactsIconUnselected,
      solidIcon: ContactsIconSelected,
      key: "contacts",
      to: "/app/contacts",
      match: /^\/app\/contacts/,
      enabled: true, // Assuming contacts are always available
    },
    {
      label: t('appNav.contactCenter'),
      icon: HeadphonesIcon,
      solidIcon: HeadphonesSolidIcon,
      key: "contact-center",
      to: "/app/contact-center",
      match: /^\/app\/contact-center/,
      enabled: currentUser?.capabilities.includes("Contact Center Complete"),
    },
    {
      label: t('appNav.webinars'),
      icon: WebinarsIconUnselected,
      solidIcon: WebinarsIconSelected,
      key: "webinars",
      to: "/app/webinars",
      match: /^\/app\/webinars/,
      enabled: currentUser?.capabilities.includes("GoTo Webinar"),
    },
    {
      label: t('appNav.analytics'),
      icon: AnalyticsIcon,
      solidIcon: AnalyticsIcon,
      key: "analytics",
      to: "/app/analytics",
      match: /^\/app\/analytics/,
      enabled: currentUser?.capabilities.includes("Advanced Reporting and Analytics"),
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
        !menuBtnRef.current.contains(e.target as Node) &&
        menuPopoverRef.current &&
        !menuPopoverRef.current.contains(e.target as Node)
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
        {NAV_ITEMS.filter(item => item.enabled !== false).map((item) => {
          const active = isActive(item);
          const Icon = active && item.solidIcon ? item.solidIcon : item.icon;
          if (expanded) {
            return (
              <NavLink
                key={item.key}
                to={item.to}
                end={item.key === "phone"}
                className={({ isActive: navActive }) =>
                  [
                    "flex items-center mx-1.5 my-0.5 px-2 transition-colors cursor-pointer",
                    (active || navActive) ? "bg-white" : "hover:bg-white/10",
                  ].join(" ")
                }
                style={{
                  minHeight: 40,
                  height: 40,
                  borderRadius: 8,
                  boxShadow: "none",
                  textDecoration: "none",
                  ...(active ? { background: "#fff" } : {}),
                }}
                tabIndex={0}
              >
                <span className="flex items-center justify-center mr-4">
                  <Icon
                    className="w-6 h-6"
                    color={active ? GOTO_GREEN : "#fff"}
                    strokeWidth={active ? 2.2 : 1.7}
                    fill={active ? GOTO_GREEN : "none"}
                  />
                </span>
                <span
                  className={`pr-2 font-normal tracking-tight ${
                    active ? "text-[#1b8756]" : "text-white"
                  }`}
                  style={{
                    fontWeight: 400,
                    letterSpacing: "-0.01em",
                    maxWidth: 90,
                    lineHeight: "1.2",
                    display: "block",
                    fontSize: "11px",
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
                    (active || navActive) ? "bg-white" : "hover:bg-white/10",
                  ].join(" ")
                }
                style={{
                  minHeight: 40,
                  height: 40,
                  borderRadius: 8,
                  boxShadow: "none",
                  textDecoration: "none",
                  ...(active ? { background: "#fff" } : {}),
                }}
                title={item.label}
                tabIndex={0}
              >
                <span className="flex items-center justify-center">
                  <Icon
                    className="w-6 h-6"
                    color={active ? GOTO_GREEN : "#fff"}
                    strokeWidth={active ? 2.2 : 1.7}
                    fill={active ? GOTO_GREEN : "none"}
                  />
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
          >
            <NineDotMenuIcon className="w-6 h-6" />
          </button>
          {menuOpen && menuPos && (
            <div
              ref={menuPopoverRef}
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
                  left: -7,
                  top: MENU_HEIGHT - 28,
                  width: 8,
                  height: 16,
                  zIndex: 2,
                  pointerEvents: "none",
                }}
              >
                <svg width="8" height="16" viewBox="0 0 8 16" fill="none">
                  <path d="M0 8L8 0V16L0 8Z" fill="white" />
                </svg>
              </div>
              <div
                className="rounded-lg shadow-lg border border-gray-200"
                style={{
                  background: "#fff",
                  borderRadius: 8,
                  padding: "4px",
                  overflow: "hidden",
                  minWidth: 220,
                  maxWidth: 260,
                  width: 240,
                }}
              >
                {NINE_DOT_MENU_ITEMS.map((item, idx) => (
                  <button
                    key={item.label}
                    className={`block w-full text-left px-4 py-2 text-base font-normal text-black transition-colors rounded`}
                    style={{
                      background: hoveredIdx === idx ? "#f5f6f7" : "transparent",
                      border: "none",
                      outline: "none",
                      cursor: "pointer",
                      fontSize: 16,
                      fontWeight: 400,
                      textDecoration: "none",
                      display: "block",
                      minHeight: 40,
                    }}
                    tabIndex={0}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    onClick={() => {
                      setMenuOpen(false);
                      if (item.href !== "#") {
                        navigate(item.href);
                      }
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        {/* Collapse button at the very bottom */}
        {!isMobile && (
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
        )}
      </div>
    </nav>
  );
}