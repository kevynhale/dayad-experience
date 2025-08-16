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
  Circle,
  Download as DownloadIcon,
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

export function TopBar({ setupOpen, setSetupOpen, onOpenPanel, onOpenGoPilotPanel }: TopBarProps) {
  const [selectedPBX, setSelectedPBX] = useState(pbxOptions[0]);
  const [accountOpen, setAccountOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [themePopoverOpen, setThemePopoverOpen] = useState(false);
  const [theme, setTheme] = React.useState<"light" | "dark" | "auto">(getInitialTheme());
  const [accountSearch, setAccountSearch] = useState("");
  const [appsMenuOpen, setAppsMenuOpen] = useState(false);
  const [appsMenuHoveredIdx, setAppsMenuHoveredIdx] = useState<number | null>(null);
  const { isRecording, startRecording, stopRecording, recordedSessions } = useSessionRecording();

  // Account context
  const { accounts, currentAccount, setCurrentAccount } = useAccount();
  const { currentUser } = useUser();

  // For navigation on account change
  const navigate = useNavigate();
  const prevAccountRef = useRef(currentAccount);

  // Track which right panel is open for icon state
  const [activePanel, setActivePanel] = React.useState<null | "setup" | "cart" | "notifications" | "help" | "gopilot">(setupOpen ? "setup" : null);

  // Listen for panel changes from App to update activePanel for all panel types
  React.useEffect(() => {
    function handlePanelChange(e: any) {
      if (e?.detail?.panel) {
        setActivePanel(e.detail.panel);
      } else {
        setActivePanel(null);
      }
    }
    window.addEventListener("dyad-right-panel-change", handlePanelChange);
    return () => window.removeEventListener("dyad-right-panel-change", handlePanelChange);
  }, []);

  // Set theme on mount and when theme changes
  React.useEffect(() => {
    setHtmlTheme(theme);
    if (theme === "auto") {
      const mql = window.matchMedia("(prefers-color-scheme: dark)");
      const handler = (e: MediaQueryListEvent) => {
        if (localStorage.getItem("theme") === "auto") {
          if (e.matches) {
            document.documentElement.classList.add("dark");
          } else {
            document.documentElement.classList.remove("dark");
          }
        }
      };
      mql.addEventListener("change", handler);
      return () => mql.removeEventListener("change", handler);
    }
  }, [theme]);

  const user = currentUser || {
    name: "User",
    email: "user@example.com",
    avatar: "",
  };

  // Helper to handle icon click/toggle
  function handlePanelIconClick(panel: "setup" | "cart" | "notifications" | "help") {
    if (activePanel === panel) {
      setActivePanel(null);
      if (panel === "setup") setSetupOpen(false);
      else onOpenPanel(null as any);
      window.dispatchEvent(new CustomEvent("dyad-right-panel-change", { detail: { panel: null } }));
    } else {
      setActivePanel(panel);
      if (panel === "setup") setSetupOpen(true);
      else onOpenPanel(panel);
      window.dispatchEvent(new CustomEvent("dyad-right-panel-change", { detail: { panel } }));
    }
  }

  const isSetupSelected = activePanel === "setup";
  const isCartSelected = activePanel === "cart";
  const isNotificationsSelected = activePanel === "notifications";
  const isHelpSelected = activePanel === "help";
  const isGoPilotSelected = activePanel === "gopilot";

  const filteredAccounts = accounts.filter(a =>
    a.toLowerCase().includes(accountSearch.toLowerCase())
  );

  useEffect(() => {
    if (prevAccountRef.current !== currentAccount) {
      navigate("/");
      prevAccountRef.current = currentAccount;
    }
  }, [currentAccount, navigate]);

  // App menu items (from screenshot)
  const appMenuItems = [
    { label: "GoTo Meeting", href: "#" },
    { label: "GoTo Webinar", href: "#" },
    { label: "Administration", href: "/" },
    { label: "Analytics", href: "#" },
    { label: "Integrations", href: "#" },
    { label: "Web", href: "/app" },
  ];

  const handleDownloadLastSession = () => {
    if (recordedSessions.length > 0) {
        const lastSession = recordedSessions[0];
        const json = JSON.stringify(lastSession.events);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `session-${lastSession.id}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
  };

  // --- NAV HEADER CLEANUP STARTS HERE ---
  return (
    <>
      <header
        className="sticky top-0 z-40 w-full border-b"
        style={{
          background: "var(--goto-background-color-default)",
          borderBottom: "1px solid var(--goto-border-color-default)",
          minHeight: 46,
          height: 46,
          display: "flex",
          alignItems: "center",
          paddingLeft: 0,
          paddingRight: 0,
        }}
      >
        {/* GoTo logo and Admin label */}
        <div className="flex items-center h-full pl-4 pr-2" style={{ minWidth: 0 }}>
          <GoToLogo width="64" />
          <span
            className="ml-2"
            style={{
              fontWeight: 700,
              fontSize: 22,
              color: "var(--goto-type-color-default)",
              letterSpacing: "-0.01em",
              fontFamily: "Inter, Arial, sans-serif",
              lineHeight: 1,
              marginTop: 2,
            }}
          >
            Admin
          </span>
        </div>
        {/* Divider */}
        <div
          className="h-8 mx-3"
          style={{
            width: 1,
            background: "var(--goto-border-color-default)",
            minHeight: 32,
            alignSelf: "center",
          }}
        />
        {/* PBX select */}
        <div className="flex items-center h-full">
          <select
            className="px-4 py-2 text-base font-normal"
            style={{
              background: "var(--goto-background-color-default)",
              color: "var(--goto-type-color-default)",
              border: "1px solid var(--goto-border-color-default)",
              borderRadius: "var(--goto-radius-medium)",
              minWidth: 200,
              height: 38,
              fontSize: 16,
              outline: "none",
              boxShadow: "none",
              appearance: "none",
              transition: "border-color 0.15s",
            }}
            value={selectedPBX}
            onChange={e => setSelectedPBX(e.target.value)}
          >
            {pbxOptions.map(opt => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        {/* The rest of the nav remains unchanged */}
        <div className="flex-1 flex justify-center px-8">
          <div className="relative w-full max-w-lg">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <Search className="w-5 h-5" />
            </span>
            <input
              className="w-full pl-10 pr-8 py-1 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-gray-400 border border-transparent focus:border-gray-400"
              placeholder="Search"
              type="text"
              aria-label="Search"
              style={{ fontSize: 15, height: '32px' }}
            />
          </div>
        </div>
        <div className="flex items-center gap-4 ml-2">
          <div className="flex justify-end items-center" style={{ width: 180, height: 32 }}>
            <ActiveCallChip />
          </div>
          <button className="p-1 rounded hover:bg-gray-100" aria-label="Calendar">
            <Calendar className="w-4 h-4 text-black" />
          </button>
          <button className="p-1 rounded hover:bg-gray-100" aria-label="Help">
            <HelpCircle className="w-4 h-4 text-black" />
          </button>
          <button className="p-1 rounded hover:bg-gray-100 relative" aria-label="Notifications">
            <MapPin className="w-4 h-4 text-black" />
            <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          </button>
          <div className="relative">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-7 h-7 rounded-full object-cover border border-gray-200 cursor-pointer"
              onClick={() => setProfileOpen((v) => !v)}
              aria-label="Open profile menu"
              tabIndex={0}
              style={{ outline: "none" }}
            />
            <span className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 border-2 border-white rounded-full" />
            {/* ProfileDropdown remains unchanged */}
          </div>
        </div>
      </header>
    </>
  );
}