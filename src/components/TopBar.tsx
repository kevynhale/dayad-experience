import { GoToLogo } from "@/components/GoToLogo";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import {
  ChevronDown,
  Rocket,
  ShoppingCart,
  Bell,
  HelpCircle,
  Grid,
  UserCircle2,
  PlusSquare,
  LogOut,
  ExternalLink,
  ChevronRight,
  Moon,
  User as UserIcon,
  Check,
  Sun,
  Laptop2,
  Search,
} from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { useAccount } from "@/context/AccountContext";
import { useNavigate } from "react-router-dom";

// ... (rest of the code remains unchanged)

export function TopBar({ setupOpen, setSetupOpen, onOpenPanel, onOpenGoPilotPanel }: TopBarProps) {
  // ... (all hooks and logic remain unchanged)

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white dark:bg-[#181c20] border-b border-gray-200 dark:border-[#23272c]">
        <div className="relative flex items-center h-[46px] px-4 gap-4" style={{ minHeight: 46 }}>
          {/* Centered logo */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-10">
            <GoToLogo />
          </div>
          {/* Left content */}
          <span className="ml-2 text-lg font-medium text-gray-900 dark:text-white z-0">Admin</span>
          <div className="mx-4 h-8 border-l border-gray-300 dark:border-[#23272c] z-0" />
          <select
            className="border border-gray-300 dark:border-[#23272c] rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-white dark:bg-[#23272c] min-w-[170px] text-gray-900 dark:text-white z-0"
            value={selectedPBX}
            onChange={e => setSelectedPBX(e.target.value)}
          >
            {pbxOptions.map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          <Popover open={accountOpen} onOpenChange={setAccountOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                className="ml-2 px-2 py-1.5 text-base font-normal text-black dark:text-white hover:bg-gray-100 dark:hover:bg-[#23272c] flex items-center gap-2 z-0"
                aria-label="Select account"
              >
                <span className="truncate max-w-[180px]">{currentAccount}</span>
                <ChevronDown className="w-4 h-4" />
              </Button>
            </PopoverTrigger>
            {/* ...popover content unchanged... */}
          </Popover>
          <div className="flex-1 z-0" />
          {/* Right content */}
          <Button
            variant="ghost"
            className={`flex items-center gap-2 px-3 py-1.5 font-medium text-sm ${isGoPilotSelected ? "bg-blue-50" : ""} z-0`}
            onClick={() => {
              if (isGoPilotSelected) {
                window.dispatchEvent(new CustomEvent("dyad-right-panel-change", { detail: { panel: null } }));
              } else {
                onOpenGoPilotPanel();
                window.dispatchEvent(new CustomEvent("dyad-right-panel-change", { detail: { panel: "gopilot" } }));
              }
            }}
            aria-pressed={isGoPilotSelected}
          >
            <PlusSquare className="w-5 h-5 text-pink-500" />
            <span
              className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent"
            >
              Ask GoPilot
            </span>
          </Button>
          <div className="flex items-center gap-2 ml-2 z-0">
            {/* ...right icons unchanged... */}
          </div>
          {/* User Avatar with dropdown */}
          <Popover open={profileOpen} onOpenChange={setProfileOpen}>
            <PopoverTrigger asChild>
              <button
                className="ml-2 w-8 h-8 rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-blue-500 z-0"
                aria-label="Open profile menu"
                type="button"
              >
                <Avatar className="w-8 h-8">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>
                    <UserCircle2 className="w-6 h-6 text-gray-400" />
                  </AvatarFallback>
                </Avatar>
              </button>
            </PopoverTrigger>
            {/* ...popover content unchanged... */}
          </Popover>
        </div>
      </header>
    </>
  );
}