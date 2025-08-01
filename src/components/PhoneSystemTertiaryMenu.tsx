import React from "react";
import {
  Phone,
  List,
  BarChart2,
  ArrowRightLeft,
  Share2,
  Users,
  Voicemail,
  Voicemail as SharedVoicemail,
  PhoneForwarded,
  Filter,
  Calendar,
  Music,
  BookText,
  MessageCircle,
  SquareDashedBottom,
  LayoutDashboard,
  ListOrdered,
  Inbox,
  MessageSquare,
  Flag,
  HelpCircle,
  User,
  Settings,
  Map,
  Globe,
  Share,
  Server,
  Network,
  ExternalLink,
} from "lucide-react";
import { useLocation, Link } from "react-router-dom";

const topItems = [
  {
    label: "Phone numbers",
    icon: Phone,
    to: "/phone-system/phone-numbers",
    activeMatch: "/phone-system/phone-numbers",
  },
  {
    label: "Extensions overview",
    icon: List,
    to: "/phone-system/extensions-overview",
    activeMatch: "/phone-system/extensions-overview",
  },
  {
    label: "Call reports",
    icon: BarChart2,
    to: "/phone-system/call-reports",
    external: true,
    activeMatch: "/phone-system/call-reports",
  },
];

const callRoutes = [
  {
    label: "Direct extensions",
    icon: ArrowRightLeft,
    to: "/phone-system/direct-extensions",
  },
  {
    label: "Dial plans",
    icon: Share2,
    to: "/phone-system/dial-plans",
  },
  {
    label: "Ring groups",
    icon: Users,
    to: "/phone-system/ring-groups",
  },
  {
    label: "Virtual fax",
    icon: Voicemail,
    to: "/phone-system/virtual-fax",
  },
  {
    label: "Shared voicemail",
    icon: SharedVoicemail,
    to: "/phone-system/shared-voicemail",
  },
  {
    label: "Conference bridges",
    icon: PhoneForwarded,
    to: "/phone-system/conference-bridges",
  },
];

const utilities = [
  {
    label: "Call filters",
    icon: Filter,
    to: "/phone-system/call-filters",
  },
  {
    label: "Schedules",
    icon: Calendar,
    to: "/phone-system/schedules",
  },
  {
    label: "Audio library",
    icon: Music,
    to: "/phone-system/audio-library",
  },
  {
    label: "Directories",
    icon: BookText,
    to: "/phone-system/directories",
  },
  {
    label: "Paging",
    icon: MessageCircle,
    to: "/phone-system/paging",
  },
  {
    label: "SMS compliance",
    icon: SquareDashedBottom,
    to: "/phone-system/sms-compliance",
  },
];

const contactCenter = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    to: "/phone-system/dashboard",
  },
  {
    label: "Call queues",
    icon: ListOrdered,
    to: "/phone-system/call-queues",
  },
  {
    label: "Inboxes",
    icon: Inbox,
    to: "/phone-system/inboxes",
  },
  {
    label: "Outbound queues",
    icon: MessageSquare,
    to: "/phone-system/outbound-queues",
  },
  {
    label: "Chat Assistants",
    icon: MessageSquare,
    to: "/phone-system/chat-assistants",
  },
  {
    label: "Flags",
    icon: Flag,
    to: "/phone-system/flags",
  },
  {
    label: "Surveys",
    icon: HelpCircle,
    to: "/phone-system/surveys",
    badge: "New",
  },
  {
    label: "Users",
    icon: User,
    to: "/phone-system/users",
  },
  {
    label: "General settings",
    icon: Settings,
    to: "/phone-system/general-settings",
  },
];

const advanced = [
  {
    label: "Extension mappings",
    icon: Map,
    to: "/phone-system/extension-mappings",
  },
  {
    label: "Network access",
    icon: Globe,
    to: "/phone-system/network-access",
  },
  {
    label: "Outbound proxies",
    icon: Share,
    to: "/phone-system/outbound-proxies",
  },
  {
    label: "Registration proxies",
    icon: Server,
    to: "/phone-system/registration-proxies",
  },
  {
    label: "SIP trunks",
    icon: Network,
    to: "/phone-system/sip-trunks",
  },
];

export function PhoneSystemTertiaryMenu() {
  const location = useLocation();

  // Helper to check if a route is active
  const isActive = (to: string) =>
    location.pathname === to || location.pathname.startsWith(to + "/");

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
              className={`flex items-center gap-3 px-6 py-2 rounded-none border-l-4 transition-colors
                ${
                  active
                    ? "bg-[#316be8] border-[#316be8] text-white font-semibold"
                    : "bg-transparent border-transparent text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#23272c]"
                }
              `}
              style={{ minHeight: 44 }}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
            >
              <item.icon
                className={`w-5 h-5 ${
                  active ? "text-white" : "text-gray-500 dark:text-gray-400"
                }`}
              />
              <span>{item.label}</span>
              {item.external && (
                <ExternalLink className="w-4 h-4 ml-1 text-white opacity-80" />
              )}
            </Link>
          );
        })}
      </nav>
      <div className="my-2 border-t border-gray-200 dark:border-[#23272c]" />
      {/* Call routes */}
      <div className="px-6 mb-1 text-xs font-semibold text-gray-700 dark:text-gray-400">Call routes</div>
      <nav className="flex flex-col gap-0 mb-2">
        {callRoutes.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 px-6 py-2 rounded-none border-l-4 transition-colors
                ${
                  active
                    ? "bg-[#eaf1fe] border-[#316be8] text-[#316be8] font-semibold"
                    : "bg-transparent border-transparent text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#23272c]"
                }
              `}
              style={{ minHeight: 40 }}
            >
              <item.icon className={`w-5 h-5 ${active ? "text-[#316be8]" : "text-gray-500 dark:text-gray-400"}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="my-2 border-t border-gray-200 dark:border-[#23272c]" />
      {/* Utilities */}
      <div className="px-6 mb-1 text-xs font-semibold text-gray-700 dark:text-gray-400">Utilities</div>
      <nav className="flex flex-col gap-0 mb-2">
        {utilities.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 px-6 py-2 rounded-none border-l-4 transition-colors
                ${
                  active
                    ? "bg-[#eaf1fe] border-[#316be8] text-[#316be8] font-semibold"
                    : "bg-transparent border-transparent text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#23272c]"
                }
              `}
              style={{ minHeight: 40 }}
            >
              <item.icon className={`w-5 h-5 ${active ? "text-[#316be8]" : "text-gray-500 dark:text-gray-400"}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="my-2 border-t border-gray-200 dark:border-[#23272c]" />
      {/* Contact center */}
      <div className="px-6 mb-1 text-xs font-semibold text-gray-700 dark:text-gray-400">Contact center</div>
      <nav className="flex flex-col gap-0 mb-2">
        {contactCenter.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 px-6 py-2 rounded-none border-l-4 transition-colors
                ${
                  active
                    ? "bg-[#eaf1fe] border-[#316be8] text-[#316be8] font-semibold"
                    : "bg-transparent border-transparent text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#23272c]"
                }
              `}
              style={{ minHeight: 40 }}
            >
              <item.icon className={`w-5 h-5 ${active ? "text-[#316be8]" : "text-gray-500 dark:text-gray-400"}`} />
              <span>{item.label}</span>
              {item.badge && (
                <span className="ml-2 px-2 py-0.5 rounded bg-blue-100 text-blue-700 text-xs font-bold">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
      <div className="my-2 border-t border-gray-200 dark:border-[#23272c]" />
      {/* Advanced */}
      <div className="px-6 mb-1 text-xs font-semibold text-gray-700 dark:text-gray-400">Advanced</div>
      <nav className="flex flex-col gap-0 mb-2">
        {advanced.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 px-6 py-2 rounded-none border-l-4 transition-colors
                ${
                  active
                    ? "bg-[#eaf1fe] border-[#316be8] text-[#316be8] font-semibold"
                    : "bg-transparent border-transparent text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#23272c]"
                }
              `}
              style={{ minHeight: 40 }}
            >
              <item.icon className={`w-5 h-5 ${active ? "text-[#316be8]" : "text-gray-500 dark:text-gray-400"}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="flex-1" />
    </aside>
  );
}