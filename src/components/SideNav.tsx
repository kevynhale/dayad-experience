import {
  Home,
  HomeIcon,
  User,
  UserIcon,
  Inbox,
  InboxIcon,
  Bot,
  BotIcon,
  MonitorSmartphone,
  MonitorSmartphoneIcon,
  Building2,
  Building2Icon,
  Phone,
  PhoneIcon,
  CreditCard,
  CreditCardIcon,
  Settings as SettingsIcon,
  Settings2,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import React from "react";

const navItems = [
  {
    label: "Home",
    icon: Home,
    solidIcon: HomeIcon,
    to: "/",
  },
  {
    label: "People",
    icon: User,
    solidIcon: UserIcon,
    to: "/people",
  },
  {
    label: "Inbox",
    icon: Inbox,
    solidIcon: InboxIcon,
    to: "/inbox",
  },
  {
    label: "Digital Workforce",
    icon: Bot,
    solidIcon: BotIcon,
    to: "/digital-workforce",
    new: true,
    multiline: true,
  },
  {
    label: "Devices",
    icon: MonitorSmartphone,
    solidIcon: MonitorSmartphoneIcon,
    to: "/devices",
  },
  {
    label: "Locations",
    icon: Building2,
    solidIcon: Building2Icon,
    to: "/locations",
  },
  {
    label: "Phone system",
    icon: Phone,
    solidIcon: PhoneIcon,
    to: "/phone-system",
  },
  {
    label: "Jive Billing",
    icon: CreditCard,
    solidIcon: CreditCardIcon,
    to: "/jive-billing",
  },
  {
    label: "Settings",
    icon: SettingsIcon,
    solidIcon: Settings2,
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
      <div className="flex flex-col flex-1 gap-1 mt-2">
        {navItems.map((item) => {
          // Fix: active for all /people subroutes
          const active =
            item.to === "/"
              ? location.pathname === "/"
              : location.pathname === item.to || location.pathname.startsWith(item.to + "/");
          // Use solid icon for selected, line for unselected
          const Icon = active && item.solidIcon ? item.solidIcon : item.icon;
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`relative flex ${expanded ? "items-center" : "items-center justify-center"} my-0.5 mx-1.5 px-2 transition-colors
                ${active
                  ? "bg-white rounded-lg"
                  : "bg-transparent hover:bg-white/10 hover:rounded-lg"
                }`}
              style={{ minHeight: 48, height: 48 }}
            >
              {/* "New" flag in upper right of selected container */}
              {item.new && active && (
                <span
                  className="absolute"
                  style={{
                    top: 6,
                    right: 8,
                    zIndex: 20,
                    pointerEvents: "none",
                  }}
                >
                  <span
                    className="bg-yellow-300 text-black font-extrabold"
                    style={{
                      fontSize: 9,
                      padding: "1px 5px",
                      borderRadius: 6,
                      letterSpacing: 0.2,
                      fontWeight: 800,
                      boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                      minWidth: 0,
                      minHeight: 0,
                      lineHeight: 1.1,
                      display: "inline-block",
                    }}
                  >
                    NEW
                  </span>
                </span>
              )}
              <div
                className={`flex items-center justify-center relative ${expanded ? "mr-2" : ""}`}
                style={{
                  width: 32,
                  height: 32,
                  marginLeft: 0,
                }}
              >
                <Icon
                  className={`${
                    active ? "text-blue-600" : "text-white"
                  } w-6 h-6`}
                  strokeWidth={active ? 2.2 : 1.7}
                  fill={active ? "currentColor" : "none"}
                />
              </div>
              {expanded && (
                <div className="flex items-center min-w-0 flex-1 relative" style={{height: 32}}>
                  <span
                    className={`${
                      active ? "text-blue-600" : "text-white"
                    } text-xs font-normal tracking-tight pr-2 ${
                      item.multiline
                        ? "whitespace-normal leading-tight"
                        : "whitespace-nowrap overflow-hidden text-ellipsis"
                    }`}
                    style={{
                      letterSpacing: "-0.01em",
                      maxWidth: item.multiline ? 70 : 90,
                      lineHeight: item.multiline ? "1.1" : "1.2",
                      display: "block",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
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