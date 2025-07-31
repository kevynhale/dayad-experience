import {
  Home,
  User,
  Inbox,
  Bot,
  MonitorSmartphone,
  Building2,
  Phone,
  CreditCard,
  Settings as SettingsIcon,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import React from "react";

const navItems = [
  {
    label: "Home",
    icon: Home,
    to: "/",
  },
  {
    label: "People",
    icon: User,
    to: "/people",
  },
  {
    label: "Inbox",
    icon: Inbox,
    to: "/inbox",
  },
  {
    label: "Digital Workforce",
    icon: Bot,
    to: "/digital-workforce",
    new: true,
  },
  {
    label: "Devices",
    icon: MonitorSmartphone,
    to: "/devices",
  },
  {
    label: "Locations",
    icon: Building2,
    to: "/locations",
  },
  {
    label: "Phone system",
    icon: Phone,
    to: "/phone-system",
  },
  {
    label: "Jive Billing",
    icon: CreditCard,
    to: "/jive-billing",
  },
  {
    label: "Settings",
    icon: SettingsIcon,
    to: "/settings",
  },
];

const TOPBAR_HEIGHT = 56; // px, matches TopBar h-14

type SideNavProps = {
  expanded: boolean;
  setExpanded: (v: boolean) => void;
};

export function SideNav({ expanded, setExpanded }: SideNavProps) {
  const location = useLocation();

  return (
    <nav
      className={`bg-black flex flex-col transition-all duration-200 ${
        expanded ? "w-44" : "w-16"
      }`}
      style={{
        minWidth: expanded ? 176 : 64,
        height: `calc(100vh - ${TOPBAR_HEIGHT}px)`,
      }}
    >
      <div className="flex flex-col flex-1 gap-2 mt-4">
        {navItems.map((item) => {
          // Fix: active for all /people subroutes
          const active =
            item.to === "/"
              ? location.pathname === "/"
              : location.pathname === item.to || location.pathname.startsWith(item.to + "/");
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center mx-2 my-1 rounded-2xl transition-colors ${
                active ? "bg-white" : "bg-transparent hover:bg-white/10"
              }`}
              style={{ minHeight: 56 }}
            >
              <div
                className={`flex items-center justify-center ${
                  expanded ? "ml-2 mr-3" : "mx-auto"
                }`}
                style={{ width: 40, height: 40 }}
              >
                <item.icon
                  className={`${
                    active ? "text-blue-600" : "text-white"
                  } w-7 h-7`}
                  strokeWidth={2.2}
                />
              </div>
              {expanded && (
                <>
                  <span
                    className={`text-base font-medium ${
                      active ? "text-blue-600" : "text-white"
                    }`}
                  >
                    {item.label}
                  </span>
                  {item.new && (
                    <span className="ml-2 px-2 py-0.5 rounded bg-yellow-300 text-black text-xs font-bold leading-none">
                      New
                    </span>
                  )}
                </>
              )}
            </Link>
          );
        })}
        {/* Spacer to push collapse button to bottom */}
        <div className="flex-1" />
      </div>
      <button
        className="flex items-center mb-6 mx-2 rounded-2xl px-2 py-2 hover:bg-white/10 transition-colors"
        onClick={() => setExpanded(!expanded)}
        style={{ alignSelf: expanded ? "flex-start" : "center" }}
      >
        <span className="flex items-center justify-center w-8 h-8">
          {expanded ? (
            <ChevronsLeft className="text-white w-6 h-6" />
          ) : (
            <ChevronsRight className="text-white w-6 h-6" />
          )}
        </span>
        {expanded && (
          <span className="ml-2 text-white font-medium text-base">
            Collapse
          </span>
        )}
      </button>
    </nav>
  );
}