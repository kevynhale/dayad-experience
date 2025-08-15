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
import { useTranslation } from "react-i18next";

export function PhoneSystemTertiaryMenu() {
  const location = useLocation();
  const { t } = useTranslation();

  const topItems = [
    {
      label: t('phoneSystemTertiary.phoneNumbers'),
      icon: Phone,
      to: "/phone-system/phone-numbers",
      activeMatch: "/phone-system/phone-numbers",
    },
    {
      label: t('phoneSystemTertiary.extensionsOverview'),
      icon: List,
      to: "/phone-system/extensions-overview",
      activeMatch: "/phone-system/extensions-overview",
    },
    {
      label: t('phoneSystemTertiary.callReports'),
      icon: BarChart2,
      to: "/phone-system/call-reports",
      external: true,
      activeMatch: "/phone-system/call-reports",
    },
  ];

  const callRoutes = [
    {
      label: t('phoneSystemTertiary.directExtensions'),
      icon: ArrowRightLeft,
      to: "/phone-system/direct-extensions",
    },
    {
      label: t('phoneSystemTertiary.dialPlans'),
      icon: Share2,
      to: "/phone-system/dial-plans",
    },
    {
      label: t('phoneSystemTertiary.ringGroups'),
      icon: Users,
      to: "/phone-system/ring-groups",
    },
    {
      label: t('phoneSystemTertiary.virtualFax'),
      icon: Voicemail,
      to: "/phone-system/virtual-fax",
    },
    {
      label: t('phoneSystemTertiary.sharedVoicemail'),
      icon: SharedVoicemail,
      to: "/phone-system/shared-voicemail",
    },
    {
      label: t('phoneSystemTertiary.conferenceBridges'),
      icon: PhoneForwarded,
      to: "/phone-system/conference-bridges",
    },
  ];

  const utilities = [
    {
      label: t('phoneSystemTertiary.callFilters'),
      icon: Filter,
      to: "/phone-system/call-filters",
    },
    {
      label: t('phoneSystemTertiary.schedules'),
      icon: Calendar,
      to: "/phone-system/schedules",
    },
    {
      label: t('phoneSystemTertiary.audioLibrary'),
      icon: Music,
      to: "/phone-system/audio-library",
    },
    {
      label: t('phoneSystemTertiary.directories'),
      icon: BookText,
      to: "/phone-system/directories",
    },
    {
      label: t('phoneSystemTertiary.paging'),
      icon: MessageCircle,
      to: "/phone-system/paging",
    },
    {
      label: t('phoneSystemTertiary.smsCompliance'),
      icon: SquareDashedBottom,
      to: "/phone-system/sms-compliance",
    },
  ];

  const contactCenter = [
    {
      label: t('phoneSystemTertiary.dashboard'),
      icon: LayoutDashboard,
      to: "/phone-system/dashboard",
    },
    {
      label: t('phoneSystemTertiary.callQueues'),
      icon: ListOrdered,
      to: "/phone-system/call-queues",
    },
    {
      label: t('phoneSystemTertiary.inboxes'),
      icon: Inbox,
      to: "/phone-system/inboxes",
    },
    {
      label: t('phoneSystemTertiary.outboundQueues'),
      icon: MessageSquare,
      to: "/phone-system/outbound-queues",
    },
    {
      label: t('phoneSystemTertiary.chatAssistants'),
      icon: MessageSquare,
      to: "/phone-system/chat-assistants",
    },
    {
      label: t('phoneSystemTertiary.flags'),
      icon: Flag,
      to: "/phone-system/flags",
    },
    {
      label: t('phoneSystemTertiary.surveys'),
      icon: HelpCircle,
      to: "/phone-system/surveys",
      badge: "New",
    },
    {
      label: t('phoneSystemTertiary.users'),
      icon: User,
      to: "/phone-system/users",
    },
    {
      label: t('phoneSystemTertiary.generalSettings'),
      icon: Settings,
      to: "/phone-system/general-settings",
    },
  ];

  const advanced = [
    {
      label: t('phoneSystemTertiary.extensionMappings'),
      icon: Map,
      to: "/phone-system/extension-mappings",
    },
    {
      label: t('phoneSystemTertiary.networkAccess'),
      icon: Globe,
      to: "/phone-system/network-access",
    },
    {
      label: t('phoneSystemTertiary.outboundProxies'),
      icon: Share,
      to: "/phone-system/outbound-proxies",
    },
    {
      label: t('phoneSystemTertiary.registrationProxies'),
      icon: Server,
      to: "/phone-system/registration-proxies",
    },
    {
      label: t('phoneSystemTertiary.sipTrunks'),
      icon: Network,
      to: "/phone-system/sip-trunks",
    },
  ];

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
        <h2 className="text-2xl font-bold text-black dark:text-white">{t('phoneSystemTertiary.phoneSystem')}</h2>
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
              {item.external && (
                <ExternalLink className="w-4 h-4 ml-1 text-white opacity-80" />
              )}
            </Link>
          );
        })}
      </nav>
      <div className="my-2 border-t border-gray-200 dark:border-[#23272c]" />
      {/* Call routes */}
      <div className="px-6 mb-1 text-xs font-semibold text-gray-700 dark:text-gray-400">{t('phoneSystemTertiary.callRoutes')}</div>
      <nav className="flex flex-col gap-0 mb-2">
        {callRoutes.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 px-6 py-2 rounded-none border-l-4 transition-colors text-base ${
                active ? selectedClass : unselectedClass
              }`}
              style={{ minHeight: 40, fontWeight: 400 }}
            >
              <item.icon className={`w-5 h-5 ${active ? "text-white" : "text-gray-500 dark:text-gray-400"}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="my-2 border-t border-gray-200 dark:border-[#23272c]" />
      {/* Utilities */}
      <div className="px-6 mb-1 text-xs font-semibold text-gray-700 dark:text-gray-400">{t('phoneSystemTertiary.utilities')}</div>
      <nav className="flex flex-col gap-0 mb-2">
        {utilities.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 px-6 py-2 rounded-none border-l-4 transition-colors text-base ${
                active ? selectedClass : unselectedClass
              }`}
              style={{ minHeight: 40, fontWeight: 400 }}
            >
              <item.icon className={`w-5 h-5 ${active ? "text-white" : "text-gray-500 dark:text-gray-400"}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="my-2 border-t border-gray-200 dark:border-[#23272c]" />
      {/* Contact center */}
      <div className="px-6 mb-1 text-xs font-semibold text-gray-700 dark:text-gray-400">{t('phoneSystemTertiary.contactCenter')}</div>
      <nav className="flex flex-col gap-0 mb-2">
        {contactCenter.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 px-6 py-2 rounded-none border-l-4 transition-colors text-base ${
                active ? selectedClass : unselectedClass
              }`}
              style={{ minHeight: 40, fontWeight: 400 }}
            >
              <item.icon className={`w-5 h-5 ${active ? "text-white" : "text-gray-500 dark:text-gray-400"}`} />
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
      <div className="px-6 mb-1 text-xs font-semibold text-gray-700 dark:text-gray-400">{t('phoneSystemTertiary.advanced')}</div>
      <nav className="flex flex-col gap-0 mb-2">
        {advanced.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 px-6 py-2 rounded-none border-l-4 transition-colors text-base ${
                active ? selectedClass : unselectedClass
              }`}
              style={{ minHeight: 40, fontWeight: 400 }}
            >
              <item.icon className={`w-5 h-5 ${active ? "text-white" : "text-gray-500 dark:text-gray-400"}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="flex-1" />
    </aside>
  );
}