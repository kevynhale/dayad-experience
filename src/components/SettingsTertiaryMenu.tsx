import React from "react";
import { useLocation, Link } from "react-router-dom";
import { Settings, Calendar, Eye, Clock, Keyboard, Languages, Inbox, Video, Phone } from "lucide-react";

const generalItems = [
  { label: "Calendar", icon: Calendar, to: "/app/settings/calendar" },
  { label: "Appearance", icon: Eye, to: "/app/settings/appearance" },
  { label: "Schedule", icon: Clock, to: "/app/settings/schedule" },
  { label: "Keyboard shortcuts", icon: Keyboard, to: "/app/settings/shortcuts" },
  { label: "Language", icon: Languages, to: "/app/settings/language" },
];

const capabilitiesItems = [
  { label: "Inbox", icon: Inbox, to: "/app/settings/inbox", hasSubmenu: true },
  { label: "Meetings", icon: Video, to: "/app/settings/meetings", hasSubmenu: true },
  { label: "Voice", icon: Phone, to: "/app/settings/voice", hasSubmenu: true },
];

export function SettingsTertiaryMenu() {
  const location = useLocation();
  const isActive = (to: string) => location.pathname.startsWith(to);

  return (
    <aside className="bg-[#f7f7f7] flex flex-col h-full min-h-0 w-64 min-w-[220px] border-r border-gray-200">
      <div className="flex items-center gap-2 px-6 mb-6 pt-6">
        <h2 className="text-2xl font-bold text-black">Settings</h2>
      </div>
      <div className="px-6 mb-1 text-sm font-semibold text-gray-700">General</div>
      <nav className="flex flex-col gap-0">
        {generalItems.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 px-6 py-2 rounded-none transition-colors ${
                active
                  ? "bg-[#1b8756] text-white"
                  : "bg-transparent text-gray-800 hover:bg-gray-100"
              }`}
              style={{ minHeight: 44, fontWeight: 400 }}
            >
              <item.icon className={`w-5 h-5 ${active ? "text-white" : "text-gray-500"}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="my-4 border-t border-gray-200" />
      <div className="px-6 mb-1 text-sm font-semibold text-gray-700">Capabilities</div>
      <nav className="flex flex-col gap-0">
        {capabilitiesItems.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center justify-between gap-3 px-6 py-2 rounded-none transition-colors ${
                active
                  ? "bg-[#1b8756] text-white"
                  : "bg-transparent text-gray-800 hover:bg-gray-100"
              }`}
              style={{ minHeight: 44, fontWeight: 400 }}
            >
              <div className="flex items-center gap-3">
                <item.icon className={`w-5 h-5 ${active ? "text-white" : "text-gray-500"}`} />
                <span>{item.label}</span>
              </div>
              {item.hasSubmenu && <ChevronDown className={`w-4 h-4 ${active ? "text-white" : "text-gray-500"}`} />}
            </Link>
          );
        })}
      </nav>
      <div className="flex-1" />
    </aside>
  );
}