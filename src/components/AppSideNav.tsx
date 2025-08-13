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
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  {
    label: "Phone",
    icon: <Phone className="w-6 h-6" />,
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

export function AppSideNav() {
  const [expanded, setExpanded] = useState(true);
  const location = useLocation();

  // Helper: determine if a nav item is active based on current path
  function isActive(item: typeof NAV_ITEMS[number]) {
    return item.match.test(location.pathname);
  }

  return (
    <nav
      className={`flex flex-col bg-[#23272c] transition-all duration-200 ${
        expanded ? "w-48" : "w-16"
      }`}
      style={{
        minWidth: expanded ? 192 : 64,
        height: "calc(100vh - 56px)",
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
                    "flex items-center mx-1.5 my-0.5 px-3 py-2 rounded-lg transition-colors cursor-pointer",
                    (active || navActive) ? "bg-[#316be8] text-white" : "hover:bg-[#353a42] text-gray-200",
                  ].join(" ")
                }
                style={{
                  minHeight: 44,
                  height: 44,
                  borderRadius: 10,
                  boxShadow: "none",
                  textDecoration: "none",
                }}
                tabIndex={0}
              >
                <span className="flex items-center justify-center mr-3">{item.icon}</span>
                <span className="text-base font-medium">{item.label}</span>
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
                    "flex items-center justify-center mx-1.5 my-0.5 p-0 rounded-lg transition-colors cursor-pointer",
                    (active || navActive) ? "bg-[#316be8] text-white" : "hover:bg-[#353a42] text-gray-200",
                  ].join(" ")
                }
                style={{
                  minHeight: 44,
                  height: 44,
                  width: 44,
                  borderRadius: 10,
                  boxShadow: "none",
                  textDecoration: "none",
                }}
                title={item.label}
                tabIndex={0}
              >
                <span className="flex items-center justify-center">{item.icon}</span>
              </NavLink>
            );
          }
        })}
        <div className="flex-1" />
        {/* Collapse button at the very bottom */}
        <button
          className={`flex items-center w-full h-12 px-0 justify-center hover:bg-[#353a42] transition`}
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
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            ) : (
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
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