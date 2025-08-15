import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Calendar, Eye, Clock, Command, Languages, Inbox, Video, LineChart, Phone, ChevronDown, ChevronUp } from "lucide-react";
import { useTranslation } from "react-i18next";

export function AppSettingsInspectorPanel() {
  const { t } = useTranslation();

  const generalItems = [
    { to: "/app/settings/calendar", label: t('settings.inspector.calendar'), icon: Calendar },
    { to: "/app/settings/appearance", label: t('settings.inspector.appearance'), icon: Eye },
    { to: "/app/settings/schedule", label: t('settings.inspector.schedule'), icon: Clock },
    { to: "/app/settings/keyboard-shortcuts", label: t('settings.inspector.keyboardShortcuts'), icon: Command },
    { to: "/app/settings/language", label: t('settings.inspector.language'), icon: Languages },
  ];

  const capabilitiesItems = [
    { key: "inbox", label: t('settings.inspector.inbox'), icon: Inbox, to: "/app/settings/inbox" },
    { key: "meetings", label: t('settings.inspector.meetings'), icon: Video, to: "/app/settings/meetings" },
    { key: "analytics", label: t('settings.inspector.analytics'), icon: LineChart, to: "/app/settings/analytics" },
    { key: "phone", label: t('settings.inspector.phone'), icon: Phone, to: "/app/settings/phone" },
  ];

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
        <h2 className="font-bold text-lg mb-5">{t('settings.title')}</h2>
      </div>
      <nav className="flex flex-col">
        <div className="px-4 py-2 text-xs font-semibold text-gray-500">{t('settings.general')}</div>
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
        <div className="px-4 py-2 text-xs font-semibold text-gray-500 mt-4">{t('settings.capabilities')}</div>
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