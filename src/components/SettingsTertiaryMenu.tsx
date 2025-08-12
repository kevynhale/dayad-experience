import React from "react";
import { useLocation, Link } from "react-router-dom";
import { Wrench, Phone, Video, Users, Waves, Info, Settings as Gear } from "lucide-react";

const mainItems = [
  {
    label: "Settings templates",
    icon: Wrench,
    to: "/admin/settings/templates",
  },
];

const capabilityItems = [
  {
    label: "Phones",
    icon: Phone,
    to: "/admin/settings/phones",
  },
  {
    label: "Meetings",
    icon: Video,
    to: "/admin/settings/meetings",
  },
  {
    label: "Rooms",
    icon: Users,
    to: "/admin/settings/rooms",
  },
  {
    label: "Engage",
    icon: Waves,
    to: "/admin/settings/engage",
  },
];

const accountItems = [
  {
    label: "Account settings",
    icon: Info,
    to: "/admin/settings/account",
  },
];

export function SettingsTertiaryMenu() {
  const location = useLocation();

  // Helper to check if a route is active
  const isActive = (to: string) => location.pathname === to;

  return (
    <aside className="bg-[#f7f7f7] flex flex-col h-full min-h-0 w-64 min-w-[220px] border-r border-gray-200">
      <div className="flex items-center gap-2 px-6 mb-6 pt-6">
        <Gear className="w-6 h-6 text-gray-700" />
        <h2 className="text-2xl font-bold text-black">Settings</h2>
      </div>
      <nav className="flex flex-col gap-0">
        {mainItems.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 px-6 py-2 rounded-none transition-colors border-l-4
                ${
                  active
                    ? "bg-[#316be8] border-[#316be8] text-white"
                    : "bg-transparent border-transparent text-gray-800 hover:bg-gray-100"
                }
                text-base
              `}
              style={{
                minHeight: 44,
                fontWeight: 400,
              }}
            >
              <item.icon
                className={`w-5 h-5 ${
                  active ? "text-white" : "text-gray-500"
                }`}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="my-4 border-t border-gray-200" />
      <div className="px-6 mb-1 text-xs font-semibold text-gray-700">Capabilities</div>
      <nav className="flex flex-col gap-0">
        {capabilityItems.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 px-6 py-2 rounded-none transition-colors border-l-4
                ${
                  active
                    ? "bg-[#316be8] border-[#316be8] text-white"
                    : "bg-transparent border-transparent text-gray-800 hover:bg-gray-100"
                }
                text-base
              `}
              style={{
                minHeight: 44,
                fontWeight: 400,
              }}
            >
              <item.icon
                className={`w-5 h-5 ${
                  active ? "text-white" : "text-gray-500"
                }`}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="my-4 border-t border-gray-200" />
      <div className="px-6 mb-1 text-xs font-semibold text-gray-700">Account</div>
      <nav className="flex flex-col gap-0">
        {accountItems.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 px-6 py-2 rounded-none transition-colors border-l-4
                ${
                  active
                    ? "bg-[#316be8] border-[#316be8] text-white"
                    : "bg-transparent border-transparent text-gray-800 hover:bg-gray-100"
                }
                text-base
              `}
              style={{
                minHeight: 44,
                fontWeight: 400,
              }}
            >
              <item.icon
                className={`w-5 h-5 ${
                  active ? "text-white" : "text-gray-500"
                }`}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="flex-1" />
    </aside>
  );
}