import React from "react";
import {
  Box,
  ShoppingCart,
  Activity,
  BarChart2,
  RefreshCw,
  Package,
  Network,
  Settings,
} from "lucide-react";
import { useLocation, Link } from "react-router-dom";

const mainItems = [
  {
    label: "Products",
    icon: Box,
    to: "/",
  },
  {
    label: "Phone system orders",
    icon: ShoppingCart,
    to: "/orders",
  },
  {
    label: "System health",
    icon: Activity,
    to: "/system-health",
  },
  {
    label: "Reports",
    icon: BarChart2,
    to: "/reports",
  },
  {
    label: "Activity",
    icon: RefreshCw,
    to: "/activity",
  },
  {
    label: "Integrations",
    icon: Package,
    to: "/integrations",
  },
  {
    label: "Network",
    icon: Network,
    to: "/network",
  },
];

const addOnItem = {
  label: "Add-ons",
  icon: Settings,
  to: "/addons",
};

export function HomeTertiaryMenu() {
  const location = useLocation();

  // Helper to check if a route is active
  const isActive = (to: string) => {
    if (to === "/") {
      // Home is active for / and all main subpages except add-ons
      return (
        location.pathname === "/" ||
        [
          "/orders",
          "/system-health",
          "/reports",
          "/activity",
          "/integrations",
          "/network",
        ].some((p) => location.pathname.startsWith(p))
      );
    }
    return location.pathname === to || location.pathname.startsWith(to + "/");
  };

  return (
    <aside className="bg-[#f7f7f7] dark:bg-[#181c20] border-r border-gray-200 dark:border-[#23272c] flex flex-col h-full min-h-0 w-64 min-w-[220px]">
      <div className="px-6 mb-6 pt-6">
        <h2 className="text-2xl font-bold text-black dark:text-white">Home</h2>
      </div>
      <nav className="flex flex-col gap-0">
        {mainItems.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 px-6 py-2 rounded-none border-l-4 transition-colors
                ${
                  active
                    ? "bg-[#316be8] border-[#316be8] text-white font-semibold"
                    : "bg-transparent border-transparent text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#23272c]"
                }
              `}
              style={{ minHeight: 44 }}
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
      <div className="my-2 border-t border-gray-200 dark:border-[#23272c]" />
      <nav className="flex flex-col gap-0">
        <Link
          to={addOnItem.to}
          className={`flex items-center gap-3 px-6 py-2 rounded-none border-l-4 transition-colors
            ${
              isActive(addOnItem.to)
                ? "bg-[#316be8] border-[#316be8] text-white font-semibold"
                : "bg-transparent border-transparent text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#23272c]"
            }
          `}
          style={{ minHeight: 44 }}
        >
          <addOnItem.icon
            className={`w-5 h-5 ${
              isActive(addOnItem.to) ? "text-white" : "text-gray-500 dark:text-gray-400"
            }`}
          />
          <span>{addOnItem.label}</span>
        </Link>
      </nav>
      <div className="flex-1" />
    </aside>
  );
}