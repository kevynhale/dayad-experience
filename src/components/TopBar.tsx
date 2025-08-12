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
        <div className="flex items-center h-[46px] px-4 gap-4" style={{ minHeight: 46 }}>
          <div className="flex items-center h-[46px]">
            <GoToLogo />
          </div>
          <span className="ml-2 text-lg font-medium text-gray-900 dark:text-white">Admin</span>
          <div className="mx-4 h-8 border-l border-gray-300 dark:border-[#23272c]" />
          <select
            className="border border-gray-300 dark:border-[#23272c] rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-white dark:bg-[#23272c] min-w-[170px] text-gray-900 dark:text-white"
            value={selectedPBX}
            onChange={e => setSelectedPBX(e.target.value)}
          >
            {pbxOptions.map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
          {/* ... rest of the component remains unchanged ... */}
        </div>
      </header>
    </>
  );
}