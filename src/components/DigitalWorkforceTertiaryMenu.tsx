import React from "react";
import { useLocation, Link } from "react-router-dom";
import { Home, Bot, BookText, FileText } from "lucide-react";
import { useTranslation } from "react-i18next";

export function DigitalWorkforceTertiaryMenu() {
  const location = useLocation();
  const { t } = useTranslation();

  const mainItems = [
    {
      label: t('digitalWorkforceTertiary.gettingStartedGuide'),
      icon: Home,
      to: "/digital-workforce/getting-started",
    },
    {
      label: t('digitalWorkforceTertiary.aiReceptionists'),
      icon: Bot,
      to: "/digital-workforce/ai-receptionists",
    },
  ];

  const resourceItems = [
    {
      label: t('digitalWorkforceTertiary.knowledge'),
      icon: BookText,
      to: "/digital-workforce/knowledge",
    },
    {
      label: t('digitalWorkforceTertiary.infoCapture'),
      icon: FileText,
      to: "/digital-workforce/info-capture",
    },
  ];

  // Helper to check if a route is active
  const isActive = (to: string) => location.pathname.startsWith(to);

  return (
    <aside className="bg-[#f7f7f7] border-r border-gray-200 flex flex-col h-full min-h-0 w-64 min-w-[220px]">
      <div className="px-6 mb-6 pt-6">
        <h2 className="text-2xl font-bold text-black">{t('digitalWorkforceTertiary.digitalWorkforce')}</h2>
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
                    ? "bg-[#316be8] border-[#316be8] text-white"
                    : "bg-transparent border-transparent text-gray-800 hover:bg-gray-100"
                }
                text-base
              `}
              style={{ minHeight: 44, fontWeight: 400 }}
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
      <div className="my-2 border-t border-gray-200" />
      <div className="px-6 mb-2">
        <span className="text-xs font-semibold text-gray-600 tracking-wide">
          {t('digitalWorkforceTertiary.resources')}
        </span>
      </div>
      <nav className="flex flex-col gap-0">
        {resourceItems.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 px-6 py-2 rounded-none border-l-4 transition-colors
                ${
                  active
                    ? "bg-[#316be8] border-[#316be8] text-white"
                    : "bg-transparent border-transparent text-gray-800 hover:bg-gray-100"
                }
                text-base
              `}
              style={{ minHeight: 44, fontWeight: 400 }}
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