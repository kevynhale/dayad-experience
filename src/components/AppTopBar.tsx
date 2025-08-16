import { GoToLogo } from "@/components/GoToLogo";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import {
  ChevronDown,
  ChevronUp,
  MapPin,
  ChevronRight,
  ExternalLink,
  Search,
  X,
  Database,
  Circle,
  Download as DownloadIcon,
  Grid3x3,
} from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { useAccount } from "@/context/AccountContext";
import { useUser } from "@/context/UserContext";
import { Link, useNavigate } from "react-router-dom";
import { GlobalSearchResults } from "./GlobalSearchResults";
import { ActiveCallChip } from "./ActiveCallChip";
import { useSessionRecording } from "@/context/SessionRecordingContext";
import { GoToGLogoIcon } from "./icons/GoToGLogoIcon";
import { GridIcon } from "./icons/GridIcon";
import { CalendarIcon } from "./icons/CalendarIcon";
import { HelpIcon } from "./icons/HelpIcon";

const pbxOptions = [
  "Search PBXs",
  "PBX 1",
  "PBX 2",
  "PBX 3",
];

const THEME_OPTIONS = [
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
  { label: "Auto (syncs with OS settings)", value: "auto" },
];

function setHtmlTheme(theme: "light" | "dark" | "auto") {
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else if (theme === "light") {
    root.classList.remove("dark");
    localStorage.setItem("theme", "light");
  } else {
    // auto: follow OS
    localStorage.setItem("theme", "auto");
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }
}

function getInitialTheme(): "light" | "dark" | "auto" {
  if (typeof window === "undefined") return "light";
  const stored = localStorage.getItem("theme");
  if (stored === "dark" || stored === "light" || stored === "auto") return stored;
  return "light";
}

type TopBarProps = {
  setupOpen: boolean;
  setSetupOpen: (open: boolean) => void;
  onOpenPanel: (mode: "setup" | "cart" | "notifications" | "help") => void;
  onOpenGoPilotPanel: () => void;
};

export function AppTopBar() {
  const { accounts, currentAccount, setCurrentAccount } = useAccount();
  const { currentUser } = useUser();
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const accountBtnRef = useRef<HTMLButtonElement | null>(null);
  const avatarRef = useRef<HTMLDivElement | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (accountBtnRef.current && !accountBtnRef.current.contains(event.target as Node)) {
        setAccountDropdownOpen(false);
      }
      if (avatarRef.current && !avatarRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const user = currentUser || {
    name: "User",
    avatar: "",
    online: false,
  };

  const btnBg = hover || accountDropdownOpen ? "bg-gray-100" : "bg-white";

  return (
    <header className="w-full bg-white border-b border-gray-200 flex items-center h-[46px] px-4" style={{ minHeight: 46, height: 46 }}>
      <GoToLogo width="64" />
      <div className="mx-4 h-8 border-l border-gray-300" />
      <div className="relative">
        <button
          ref={accountBtnRef}
          className={`flex items-center gap-1 text-base font-medium text-black rounded-md px-3 py-1 transition min-w-[160px] ${btnBg}`}
          style={{ minWidth: 240, maxWidth: 280, fontSize: 15 }}
          type="button"
          onClick={() => setAccountDropdownOpen((v) => !v)}
          aria-haspopup="listbox"
          aria-expanded={accountDropdownOpen}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <span className="truncate">{currentAccount}</span>
          {accountDropdownOpen ? (
            <ChevronUp className="w-4 h-4 ml-1 text-gray-500" />
          ) : (
            <ChevronDown className="w-4 h-4 ml-1 text-gray-500" />
          )}
        </button>
        {accountDropdownOpen && (
          <div
            className="absolute left-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 z-50"
            style={{ minWidth: 180, maxWidth: 280, width: 240, padding: 0, overflowY: "auto", maxHeight: 320 }}
            tabIndex={-1}
            role="listbox"
          >
            {accounts.map((account) => (
              <button
                key={account}
                className={`w-full text-left px-4 py-2 text-sm font-medium truncate transition ${account === currentAccount ? "bg-gray-100" : "hover:bg-gray-50"}`}
                style={{ border: "none", outline: "none", cursor: "pointer", fontWeight: 500, fontSize: 14, borderRadius: 0, background: account === currentAccount ? "#f3f4f6" : "transparent" }}
                onClick={() => { setCurrentAccount(account); setAccountDropdownOpen(false); }}
                aria-selected={account === currentAccount}
                role="option"
              >
                {account}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="flex-1 flex justify-center px-8">
        <div className="relative w-full max-w-lg" ref={searchContainerRef}>
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <Search className="w-5 h-5" />
          </span>
          <input
            className="w-full pl-10 pr-8 py-1 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-gray-400 border border-transparent focus:border-gray-400"
            placeholder="Search"
            type="text"
            aria-label="Search"
            style={{ fontSize: 15, height: '32px' }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery("");
                (searchContainerRef.current?.querySelector('input') as HTMLInputElement)?.focus();
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 bg-gray-300 rounded-full text-white hover:bg-gray-400"
            >
              <X className="w-3 h-3" />
            </button>
          )}
          {isSearchFocused && searchQuery && <GlobalSearchResults query={searchQuery} onClose={() => setIsSearchFocused(false)} />}
        </div>
      </div>
      <div className="flex items-center gap-4 ml-2">
        <div className="flex justify-end items-center" style={{ width: 180, height: 32 }}>
          <ActiveCallChip />
        </div>
        <button className="p-1 rounded hover:bg-gray-100" aria-label="Calendar">
          <CalendarIcon className="w-4 h-4 text-black" />
        </button>
        <button className="p-1 rounded hover:bg-gray-100" aria-label="Help">
          <HelpIcon className="w-4 h-4 text-black" />
        </button>
        <button className="p-1 rounded hover:bg-gray-100 relative" aria-label="Notifications">
          <MapPin className="w-4 h-4 text-black" />
          <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>
        <div className="relative" ref={avatarRef}>
          <img
            src={user.avatar}
            alt={user.name}
            className="w-7 h-7 rounded-full object-cover border border-gray-200 cursor-pointer"
            onClick={() => setProfileDropdownOpen((v) => !v)}
            aria-label="Open profile menu"
            tabIndex={0}
            style={{ outline: "none" }}
          />
          <span className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 border-2 border-white rounded-full" />
          <ProfileDropdown
            open={profileDropdownOpen}
            anchorRef={avatarRef}
            onClose={() => setProfileDropdownOpen(false)}
            user={{...user, online: true}}
            accountName={currentAccount}
          />
        </div>
      </div>
    </header>
  );
}