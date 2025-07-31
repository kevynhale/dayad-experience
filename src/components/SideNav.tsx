import {
  Home,
  User,
  ChevronDoubleLeft,
  ChevronDoubleRight,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import React, { useState } from "react";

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
  // Add more items here as needed
];

export function SideNav() {
  const [expanded, setExpanded] = useState(true);
  const location = useLocation();

  return (
    <nav
      className={`fixed top-0 left-0 h-full bg-black flex flex-col justify-between transition-all duration-200 z-50 ${
        expanded ? "w-44" : "w-16"
      }`}
      style={{ minWidth: expanded ? 176 : 64 }}
    >
      <div className="flex flex-col gap-2 mt-4">
        {navItems.map((item) => {
          const active = location.pathname === item.to || (item.to === "/" && location.pathname === "");
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex items-center mx-2 my-1 rounded-2xl transition-colors ${
                active
                  ? "bg-white"
                  : "bg-transparent hover:bg-white/10"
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
                <span
                  className={`text-base font-medium ${
                    active ? "text-blue-600" : "text-white"
                  }`}
                >
                  {item.label}
                </span>
              )}
            </Link>
          );
        })}
      </div>
      <button
        className={`flex items-center mb-6 mx-2 rounded-2xl px-2 py-2 hover:bg-white/10 transition-colors`}
        onClick={() => setExpanded((v) => !v)}
      >
        <span className="flex items-center justify-center w-8 h-8">
          {expanded ? (
            <ChevronDoubleLeft className="text-white w-6 h-6" />
          ) : (
            <ChevronDoubleRight className="text-white w-6 h-6" />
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