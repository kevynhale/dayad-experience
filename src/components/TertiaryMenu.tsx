import React from "react";
import {
  User,
  Users,
  Lock,
  UserRound,
  UsersRound,
} from "lucide-react";
import { useLocation, Link } from "react-router-dom";

const mainItems = [
  {
    label: "Users",
    icon: User,
    to: "/people/users",
  },
  {
    label: "User groups",
    icon: Users,
    to: "/people/groups",
  },
  {
    label: "Roles & permissions",
    icon: Lock,
    to: "/people/roles",
  },
];

const contactItems = [
  {
    label: "Contacts",
    icon: UserRound,
    to: "/people/contacts",
  },
  {
    label: "Contact groups",
    icon: UsersRound,
    to: "/people/contact-groups",
  },
  {
    label: "Custom fields",
    icon: null, // We'll render a styled "Aa" box
    to: "/people/custom-fields",
  },
];

export function TertiaryMenu() {
  const location = useLocation();

  // Helper to check if a route is active
  const isActive = (to: string) => location.pathname.startsWith(to);

  return (
    <aside className="bg-[#f7f7f7] border-r border-gray-200 flex flex-col h-full min-h-0 w-64 min-w-[256px] max-w-[256px]">
      <div className="px-6 mb-6 pt-6">
        <h2 className="text-2xl font-bold text-black">People</h2>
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
                    ? "bg-[#316be8] border-[#316be8] text-white font-semibold"
                    : "bg-transparent border-transparent text-gray-800 hover:bg-gray-100"
                }
              `}
              style={{ minHeight: 44 }}
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <item.icon
                  className={`w-5 h-5 ${
                    active ? "text-white" : "text-gray-500"
                  }`}
                />
              </div>
              <span className="whitespace-nowrap">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="my-5 border-t border-gray-200" />
      <div className="px-6 mb-2">
        <span className="text-xs font-semibold text-gray-600 tracking-wide">
          Contacts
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
                    ? "bg-[#316be8] border-[#316be8] text-white font-semibold"
                    : "bg-transparent border-transparent text-gray-800 hover:bg-gray-100"
                }
              `}
              style={{ minHeight: 44 }}
            >
              {item.icon ? (
                <div className="w-6 h-6 flex items-center justify-center">
                  <item.icon
                    className={`w-5 h-5 ${
                      active ? "text-white" : "text-gray-500"
                    }`}
                  />
                </div>
              ) : (
                <span
                  className={`inline-flex items-center justify-center w-6 h-6 rounded bg-gray-200 text-xs font-bold ${
                    active ? "bg-white text-[#316be8]" : "text-gray-600"
                  }`}
                  style={{ fontFamily: "monospace" }}
                >
                  Aa
                </span>
              )}
              <span className="whitespace-nowrap">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      {/* This div ensures the gray background fills the rest of the column */}
      <div className="flex-1" />
    </aside>
  );
}