import React from "react";
import { useLocation, Link } from "react-router-dom";
import { Inbox, Settings, MessageSquare } from "lucide-react";
import { useTranslation } from "react-i18next";

export function InboxTertiaryMenu() {
  const location = useLocation();
  const { t } = useTranslation();

  const items = [
    {
      label: t('inboxTertiary.inboxes'),
      icon: Inbox,
      to: "/inbox/inboxes",
    },
    {
      label: t('inboxTertiary.engageSettings'),
      icon: Settings,
      to: "/inbox/engage-settings",
    },
    {
      label: t('inboxTertiary.chatAssistants'),
      icon: MessageSquare,
      to: "/inbox/chat-assistants",
    },
  ];

  return (
    <aside className="bg-[#f7f7f7] border-r border-gray-200 flex flex-col h-full min-h-0 w-64 min-w-[220px]">
      <div className="px-6 mb-6 pt-6">
        <h2 className="text-2xl font-bold text-black">{t('inboxTertiary.inbox')}</h2>
      </div>
      <nav className="flex flex-col gap-0">
        {items.map((item) => {
          const active = location.pathname.startsWith(item.to);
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