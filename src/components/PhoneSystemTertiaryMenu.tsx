import React from "react";
import {
  Phone,
  Voicemail,
  Printer,
  // ...other icons
} from "lucide-react";
import { useLocation, Link } from "react-router-dom";

// ...existing code...

const topItems = [
  {
    label: "Calls",
    icon: Phone,
    to: "/phone-system/calls",
    activeMatch: "/phone-system/calls",
  },
  {
    label: "Voicemails",
    icon: Voicemail,
    to: "/phone-system/voicemails",
    activeMatch: "/phone-system/voicemails",
  },
  {
    label: "Fax",
    icon: Printer,
    to: "/phone-system/fax",
    activeMatch: "/phone-system/fax",
  },
  // ...existing items...
];

// ...rest of the file remains unchanged, just use topItems as before...
// (No other changes needed, just ensure these are at the top of the menu)
export function PhoneSystemTertiaryMenu() {
  const location = useLocation();

  // Helper to check if a route is active
  const isActive = (to: string) =>
    location.pathname === to || location.pathname.startsWith(to + "/");

  // Unified selected style for all menu items
  const selectedClass =
    "bg-[#316be8] border-[#316be8] text-white";
  const unselectedClass =
    "bg-transparent border-transparent text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#23272c]";

  return (
    <aside className="bg-[#f7f7f7] dark:bg-[#181c20] border-r border-gray-200 dark:border-[#23272c] flex flex-col h-full min-h-0 w-64 min-w-[220px] overflow-y-auto">
      <div className="px-6 mb-6 pt-6">
        <h2 className="text-2xl font-bold text-black dark:text-white">Phone system</h2>
      </div>
      {/* Top group */}
      <nav className="flex flex-col gap-0 mb-2">
        {topItems.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 px-6 py-2 rounded-none border-l-4 transition-colors text-base ${
                active ? selectedClass : unselectedClass
              }`}
              style={{ minHeight: 44, fontWeight: 400 }}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
            >
              <item.icon
                className={`w-5 h-5 ${
                  active ? "text-white" : "text-gray-500 dark:text-gray-400"
                }`}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      {/* ...rest of the menu unchanged... */}
    </aside>
  );
}