import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Calendar, Eye, Clock, Command, Languages, Inbox, Video, LineChart, Phone, ChevronDown, ChevronUp } from "lucide-react";

const generalItems = [
  { to: "/app/settings/calendar", label: "Calendar", icon: Calendar },
  { to: "/app/settings/appearance", label: "Appearance", icon: Eye },
  { to: "/app/settings/schedule", label: "Schedule", icon: Clock },
  { to: "/app/settings/keyboard-shortcuts", label: "Keyboard shortcuts", icon: Command },
  { to: "/app/settings/language", label: "Language", icon: Languages },
];

const capabilitiesItems = [
  { key: "inbox", label: "Inbox", icon: Inbox, to: "/app/settings/inbox" },
  { key: "meetings", label: "Meetings", icon: Video, to: "/app/settings/meetings" },
  { key: "analytics", label: "Analytics", icon: LineChart, to: "/app/settings/analytics" },
  { key: "phone", label: "Phone", icon: Phone, to: "/app/settings/phone" },
];

export function AppSettingsInspectorPanel() {
  return (
    <aside
      className="flex flex-col h-full"
      style={{
        width: "100%",
        maxWidth: 270,
        minWidth: 0,
        background: "#f7f7f7",
        borderRight: "1px solid #e5e7eb",
        boxSizing: "border-box",
      }}
    >
      <div className="pt-6 pb-2 px-4">
        <h2 className="font-bold text-lg mb-5">Settings</h2>
      </div>
      <nav className="flex flex-col">
        <div className="px-4 py-2 text-xs font-semibold text-gray-500">General</div>
        {generalItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 text-sm font-medium transition-colors ${
                isActive ? "bg-[#1b8756] text-white" : "text-black hover:bg-gray-100"
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
        <div className="px-4 py-2 text-xs font-semibold text-gray-500 mt-4">Capabilities</div>
        {capabilitiesItems.map(item => (
          <div key={item.key}>
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                `flex items-center justify-between w-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive ? "bg-[#1b8756] text-white" : "text-black hover:bg-gray-100"
                }`
              }
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </div>
            </NavLink>
          </div>
        ))}
      </nav>
    </aside>
  );
}