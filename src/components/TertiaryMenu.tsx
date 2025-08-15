import React from "react";
import {
  User,
  Users,
  Lock,
  UserRound,
  UsersRound,
} from "lucide-react";
import { useLocation, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export function TertiaryMenu() {
  const location = useLocation();
  const { t } = useTranslation();

  const mainItems = [
    {
      label: t('peopleTertiary.users'),
      icon: User,
      to: "/people/users",
    },
    {
      label: t('peopleTertiary.userGroups'),
      icon: Users,
      to: "/people/groups",
    },
    {
      label: t('peopleTertiary.rolesAndPermissions'),
      icon: Lock,
      to: "/people/roles",
    },
  ];

  const contactItems = [
    {
      label: t('peopleTertiary.contacts'),
      icon: UserRound,
      to: "/people/contacts",
    },
    {
      label: t('peopleTertiary.contactGroups'),
      icon: UsersRound,
      to: "/people/contact-groups",
    },
    {
      label: t('peopleTertiary.customFields'),
      icon: null, // We'll render a styled "Aa" box
      to: "/people/custom-fields",
    },
  ];

  // Helper to check if a route is active
  const isActive = (to: string) => location.pathname.startsWith(to);

  return (
    <aside className="bg-[#f7f7f7] dark:bg-[#181c20] border-r border-gray-200 dark:border-[#23272c] flex flex-col h-full min-h-0 w-64 min-w-[220px]">
      <div className="px-6 mb-6 pt-6">
        <h2 className="text-2xl font-bold text-black dark:text-white">{t('peopleTertiary.people')}</h2>
      </div>
      <nav className="flex flex-col gap-1">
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
                    : "bg-transparent border-transparent text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#23272c]"
                }
                text-base
              `}
              style={{ minHeight: 44, fontWeight: 400 }}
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
      <div className="my-5 border-t border-gray-200 dark:border-[#23272c]" />
      <div className="px-6 mb-2">
        <span className="text-xs font-semibold text-gray-600 dark:text-gray-400 tracking-wide">
          {t('peopleTertiary.contacts')}
        </span>
      </div>
      <nav className="flex flex-col gap-1">
        {contactItems.map((item) => {
          const active = isActive(item.to);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center gap-3 px-6 py-2 rounded-none border-l-4 transition-colors
                ${
                  active
                    ? "bg-[#316be8] border-[#316be8] text-white"
                    : "bg-transparent border-transparent text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#23272c]"
                }
                text-base
              `}
              style={{ minHeight: 44, fontWeight: 400 }}
            >
              {item.icon ? (
                <item.icon
                  className={`w-5 h-5 ${
                    active ? "text-white" : "text-gray-500 dark:text-gray-400"
                  }`}
                />
              ) : (
                <span
                  className={`inline-flex items-center justify-center w-6 h-6 rounded bg-gray-200 dark:bg-[#23272c] text-xs font-bold ${
                    active ? "bg-white dark:bg-white text-[#316be8]" : "text-gray-600 dark:text-gray-300"
                  }`}
                  style={{ fontFamily: "monospace" }}
                >
                  Aa
                </span>
              )}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      {/* This div ensures the gray background fills the rest of the column */}
      <div className="flex-1" />
    </aside>
  );
}