import { GoToLogo } from "@/components/GoToLogo";
import { ChevronDown, Calendar, HelpCircle, MapPin, UserCircle2 } from "lucide-react";
import React from "react";

export function AppTopBar() {
  // Demo user/avatar
  const user = {
    name: "Kevyn Hale",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    online: true,
  };

  return (
    <header className="w-full bg-white border-b border-gray-200 flex items-center h-[46px] px-4 relative" style={{ minHeight: 46, height: 46 }}>
      {/* Logo */}
      <div className="flex items-center h-[46px]">
        <GoToLogo />
      </div>
      {/* Divider */}
      <div className="mx-4 h-8 border-l border-gray-300" />
      {/* Account name with dropdown */}
      <button
        className="flex items-center gap-1 text-lg font-medium text-black hover:bg-gray-100 rounded px-2 py-1 transition"
        style={{ minWidth: 0 }}
        type="button"
      >
        GTCMESS Prod Manual Test
        <ChevronDown className="w-5 h-5 ml-1 text-gray-500" />
      </button>
      {/* Spacer */}
      <div className="flex-1" />
      {/* Centered Search Bar */}
      <div
        className="absolute left-0 right-0 flex justify-center pointer-events-none"
        style={{ top: 0, height: 46, zIndex: 10 }}
      >
        <div className="w-full flex justify-center items-center h-full">
          <div className="relative w-full max-w-3xl min-w-[340px] px-4">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"/>
              </svg>
            </span>
            <input
              className="w-full pl-10 pr-3 py-1 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-gray-100 border-0 shadow-none pointer-events-auto"
              placeholder="Search"
              type="text"
              aria-label="Search"
              style={{ fontSize: 16, height: 30 }}
            />
          </div>
        </div>
      </div>
      {/* Right icons */}
      <div className="flex items-center gap-6 ml-2 z-20">
        <button className="p-1 rounded hover:bg-gray-100" aria-label="Calendar">
          <Calendar className="w-6 h-6 text-black" />
        </button>
        <button className="p-1 rounded hover:bg-gray-100" aria-label="Help">
          <HelpCircle className="w-6 h-6 text-black" />
        </button>
        <button className="p-1 rounded hover:bg-gray-100 relative" aria-label="Notifications">
          <MapPin className="w-6 h-6 text-black" />
          {/* Red dot for notification */}
          <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />
        </button>
        {/* User avatar */}
        <div className="relative">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-9 h-9 rounded-full object-cover border border-gray-200"
          />
          {/* Online dot */}
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
        </div>
      </div>
    </header>
  );
}