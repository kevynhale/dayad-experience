import React from "react";
import { Menu, UserCircle2, Bell, Search, ChevronDown } from "lucide-react";

export function AppTopBar() {
  // Demo user
  const user = {
    name: "Kevyn Hale",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  };

  return (
    <header className="w-full bg-[#181c20] flex items-center h-14 px-4 shadow-sm z-20">
      {/* App menu icon (for mobile, not functional here) */}
      <button className="md:hidden mr-2 p-2 rounded hover:bg-[#23272c] focus:outline-none">
        <Menu className="w-6 h-6 text-white" />
      </button>
      {/* App name */}
      <span className="text-xl font-bold text-white tracking-tight mr-6 select-none">GoTo App</span>
      {/* Search bar */}
      <div className="flex-1 max-w-lg mx-4 hidden md:block">
        <div className="relative w-full">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Search className="w-5 h-5" />
          </span>
          <input
            className="w-full pl-10 pr-3 py-2 rounded bg-[#23272c] text-white placeholder-gray-400 focus:outline-none border-0 shadow-none"
            placeholder="Search"
            type="text"
            aria-label="Search"
            style={{ fontSize: 16 }}
          />
        </div>
      </div>
      {/* Spacer */}
      <div className="flex-1 md:hidden" />
      {/* Right icons */}
      <div className="flex items-center gap-4">
        <button className="p-2 rounded hover:bg-[#23272c] focus:outline-none" aria-label="Notifications">
          <Bell className="w-6 h-6 text-white" />
        </button>
        {/* User avatar and name */}
        <div className="flex items-center gap-2">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-8 h-8 rounded-full object-cover border border-gray-700"
          />
          <span className="text-white font-medium text-base hidden sm:block">{user.name}</span>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>
    </header>
  );
}