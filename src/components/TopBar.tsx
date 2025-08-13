import { GoToLogoSvg } from "@/components/GoToLogoSvg";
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

  // Account context
  const { accounts, currentAccount, setCurrentAccount } = useAccount();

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

  // Hardcoded user info for demo
  const user = {
    name: "Kevyn Hale",
    email: "kevyn.hale@goto.com",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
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
    { label: "Administration", href: "#" },
    { label: "Analytics", href: "#" },
    { label: "Integrations", href: "#" },
    { label: "Web", href: "/app" }, // <-- updated to link to /app
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white dark:bg-[#181c20] border-b border-gray-200 dark:border-[#23272c]">
        <div className="flex items-center h-[46px] px-4 gap-4" style={{ minHeight: 46 }}>
          <GoToLogoSvg width={110} height={28} />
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
          <Popover open={accountOpen} onOpenChange={setAccountOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                className="ml-2 px-2 py-1.5 text-base font-normal text-black dark:text-white hover:bg-gray-100 dark:hover:bg-[#23272c] flex items-center gap-2"
                aria-label="Select account"
              >
                <span className="truncate max-w-[180px]">{currentAccount}</span>
                <ChevronDown className="w-4 h-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-80 p-0 dark:bg-[#23272c]">
              <div className="p-2 border-b border-gray-200 dark:border-[#23272c]">
                <div className="relative">
                  <input
                    className="w-full border border-gray-300 dark:border-[#23272c] rounded px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200 bg-white dark:bg-[#23272c] text-black dark:text-white"
                    placeholder="Search..."
                    value={accountSearch}
                    onChange={e => setAccountSearch(e.target.value)}
                    autoFocus
                  />
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                </div>
              </div>
              <div className="py-2 max-h-80 overflow-y-auto">
                <div className="px-4 pb-2 text-xs font-semibold text-gray-500 dark:text-gray-400">
                  My Accounts
                </div>
                {filteredAccounts.length === 0 ? (
                  <div className="px-4 py-2 text-gray-400">No accounts found.</div>
                ) : (
                  filteredAccounts.map((account) => (
                    <button
                      key={account}
                      className={`w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-[#23272c] ${
                        currentAccount === account ? "bg-gray-50 dark:bg-[#23272c] font-semibold" : ""
                      }`}
                      onClick={() => {
                        setCurrentAccount(account);
                        setAccountOpen(false);
                        setAccountSearch("");
                      }}
                    >
                      {account}
                    </button>
                  ))
                )}
              </div>
            </PopoverContent>
          </Popover>
          <div className="flex-1" />
          <Button
            variant="ghost"
            className={`flex items-center gap-2 px-3 py-1.5 font-medium text-sm ${isGoPilotSelected ? "bg-blue-50" : ""}`}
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
          <div className="flex items-center gap-2 ml-2">
            <Button
              variant="ghost"
              size="icon"
              className={`p-0 w-8 h-8 ${isSetupSelected ? "bg-blue-50" : ""}`}
              aria-label="Rocket"
              onClick={() => handlePanelIconClick("setup")}
            >
              <Rocket className={`w-5 h-5 ${isSetupSelected ? "text-blue-600" : "text-black dark:text-white"}`} strokeWidth={2} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={`p-0 w-8 h-8 ${isCartSelected ? "bg-blue-50" : ""}`}
              aria-label="Cart"
              onClick={() => handlePanelIconClick("cart")}
            >
              <ShoppingCart className={`w-5 h-5 ${isCartSelected ? "text-blue-600" : "text-black dark:text-white"}`} strokeWidth={2} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={`p-0 w-8 h-8 ${isNotificationsSelected ? "bg-blue-50" : ""}`}
              aria-label="Notifications"
              onClick={() => handlePanelIconClick("notifications")}
            >
              <Bell className={`w-5 h-5 ${isNotificationsSelected ? "text-blue-600" : "text-black dark:text-white"}`} strokeWidth={2} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={`p-0 w-8 h-8 ${isHelpSelected ? "bg-blue-50" : ""}`}
              aria-label="Help"
              onClick={() => handlePanelIconClick("help")}
            >
              <HelpCircle className={`w-5 h-5 ${isHelpSelected ? "text-blue-600" : "text-black dark:text-white"}`} strokeWidth={2} />
            </Button>
            {/* 3-dots grid icon with popover menu */}
            <Popover open={appsMenuOpen} onOpenChange={setAppsMenuOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="p-0 w-8 h-8"
                  aria-label="Apps"
                  tabIndex={0}
                >
                  <Grid className="w-5 h-5 text-black dark:text-white" strokeWidth={2} />
                </Button>
              </PopoverTrigger>
              <PopoverContent
                align="end"
                sideOffset={8}
                className="p-0 border-0 shadow-2xl rounded-2xl"
                style={{
                  minWidth: 220,
                  maxWidth: 280,
                  background: "#fff",
                  boxShadow: "0 8px 32px 0 rgba(60,60,60,0.18), 0 1.5px 4px 0 rgba(60,60,60,0.08)",
                  borderRadius: 16,
                  padding: 0,
                }}
              >
                <div className="flex flex-col py-1" style={{ minWidth: 180 }}>
                  {appMenuItems.map((item) =>
                    item.href && item.href.startsWith("/")
                      ? (
                        <a
                          key={item.label}
                          href={item.href}
                          className="w-full text-left px-[18px] py-[10px] text-[15px] font-normal text-black hover:bg-gray-100 focus:bg-gray-100 transition rounded-none"
                          style={{
                            background: "none",
                            border: "none",
                            outline: "none",
                            cursor: "pointer",
                            fontSize: 15,
                            fontWeight: 400,
                            letterSpacing: 0,
                            borderRadius: 0,
                            paddingLeft: 18,
                            paddingRight: 18,
                            paddingTop: 10,
                            paddingBottom: 10,
                            textDecoration: "none",
                            display: "block",
                          }}
                          tabIndex={0}
                          onClick={e => {
                            setAppsMenuOpen(false);
                            // Use window.location to ensure full navigation
                            window.location.href = item.href;
                          }}
                        >
                          {item.label}
                        </a>
                      )
                      : (
                        <button
                          key={item.label}
                          className="w-full text-left px-[18px] py-[10px] text-[15px] font-normal text-black hover:bg-gray-100 focus:bg-gray-100 transition rounded-none"
                          style={{
                            background: "none",
                            border: "none",
                            outline: "none",
                            cursor: "pointer",
                            fontSize: 15,
                            fontWeight: 400,
                            letterSpacing: 0,
                            borderRadius: 0,
                            paddingLeft: 18,
                            paddingRight: 18,
                            paddingTop: 10,
                            paddingBottom: 10,
                          }}
                          tabIndex={0}
                          onClick={() => setAppsMenuOpen(false)}
                        >
                          {item.label}
                        </button>
                      )
                  )}
                </div>
              </PopoverContent>
            </Popover>
          </div>
          {/* User Avatar with dropdown */}
          <Popover open={profileOpen} onOpenChange={setProfileOpen}>
            <PopoverTrigger asChild>
              <button
                className="ml-2 w-8 h-8 rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-blue-500"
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
            <PopoverContent align="end" className="w-80 p-0 shadow-lg rounded-xl dark:bg-[#23272c] z-[120]">
              <div className="flex flex-col">
                {/* User info */}
                <div className="flex items-center gap-3 px-5 pt-5 pb-4">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>
                      <UserCircle2 className="w-6 h-6 text-gray-400" />
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-lg text-gray-900 dark:text-white">{user.name}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{user.email}</div>
                  </div>
                </div>
                <div className="border-t border-gray-200 dark:border-[#23272c]" />
                {/* Menu items */}
                <div className="flex flex-col py-1 relative">
                  {/* Theme popover */}
                  <Popover open={themePopoverOpen} onOpenChange={setThemePopoverOpen}>
                    <PopoverTrigger asChild>
                      <button
                        className="flex items-center w-full px-5 py-3 text-base text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-[#23272c] transition group"
                        type="button"
                        onClick={() => setThemePopoverOpen((v) => !v)}
                      >
                        <span className="mr-3">
                          <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white" />
                        </span>
                        <span className="flex-1 text-left">Theme</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent
                      align="start"
                      side="left"
                      sideOffset={8}
                      className="w-64 p-0 shadow-lg rounded-md dark:bg-[#23272c]"
                    >
                      <div className="flex flex-col divide-y divide-gray-100 dark:divide-[#23272c]">
                        {THEME_OPTIONS.map((opt) => (
                          <button
                            key={opt.value}
                            className={`flex items-center w-full px-4 py-2 text-base text-gray-900 dark:text-white transition
                              ${theme === opt.value ? "bg-gray-100 dark:bg-[#23272c] font-normal" : ""}
                              hover:bg-gray-100 dark:hover:bg-[#23272c]`}
                            type="button"
                            onClick={() => {
                              setTheme(opt.value as "light" | "dark" | "auto");
                              setThemePopoverOpen(false);
                            }}
                          >
                            <span className="w-5 flex items-center justify-center mr-2">
                              {theme === opt.value ? (
                                <Check className="w-4 h-4 text-black dark:text-white" />
                              ) : null}
                            </span>
                            <span className="flex-1 text-left">{opt.label}</span>
                          </button>
                        ))}
                      </div>
                    </PopoverContent>
                  </Popover>
                  <button
                    className="flex items-center w-full px-5 py-3 text-base text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-[#23272c] transition group"
                    type="button"
                  >
                    <span className="mr-3">
                      <UserIcon className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white" />
                    </span>
                    <span className="flex-1 text-left">Manage profile</span>
                    <ExternalLink className="w-4 h-4 text-gray-400" />
                  </button>
                  <button
                    className="flex items-center w-full px-5 py-3 text-base text-gray-900 dark:textYes! You can replace the GoToLogo with your SVG. I will:

1. Create a new `GoToLogoSvg.tsx` component with your SVG.
2. Replace all `<GoToLogo />` usages in the top navs with `<GoToLogoSvg />`.

This will ensure your SVG is used everywhere the logo appears.

---

**1. Add the SVG as a React component:**

<dyad-write path="src/components/GoToLogoSvg.tsx" description="Add GoToLogoSvg component with provided SVG.">
import React from "react";

export function GoToLogoSvg(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="141" height="32" fill="none" {...props}>
      <path fill="#000" d="M94.34 19 89.22 5H85.3l-5.12 14h2.26l1.2-3.38h7.14l1.2 3.38zM87.22 5.64l2.84 8h-5.7zM103.503 11.74c-.64-1.9-2.12-3.16-4.06-3.16-2.64 0-4.62 2.3-4.62 5.32 0 3 1.98 5.3 4.62 5.3 1.94 0 3.42-1.26 4.06-3.16V19h2.1V4.2h-2.1zm-3.36 5.52c-1.74 0-3.16-1.44-3.16-3.36 0-1.94 1.42-3.38 3.16-3.38 1.96 0 3.36 1.44 3.36 3.38 0 1.92-1.4 3.36-3.36 3.36M120.077 8.58c-1.64 0-2.92 1.12-3.4 2.84-.46-1.7-1.7-2.84-3.36-2.84-1.54 0-2.72 1.06-3.26 2.7v-2.5h-2.1V19h2.1v-5.78c0-1.58 1.02-2.72 2.46-2.72 1.26 0 2.24 1.14 2.24 2.72V19h2.1v-5.78c0-1.58 1.02-2.72 2.46-2.72 1.26 0 2.26 1.14 2.26 2.72V19h2.1v-6.1c0-2.5-1.48-4.32-3.6-4.32M125.686 5.84c0 .72.6 1.3 1.32 1.3s1.3-.58 1.3-1.3-.58-1.3-1.3-1.3-1.32.58-1.32 1.3m2.36 13.16V8.78h-2.1V19zM136.159 8.58c-1.76 0-3.1 1.1-3.66 2.84V8.78h-2.1V19h2.1v-5.78c0-1.58 1.18-2.72 2.86-2.72 1.48 0 2.64 1.14 2.64 2.72V19h2.1v-6.1c0-2.5-1.6-4.32-3.94-4.32"></path>
      <mask id="goto_admin_Black_Yellow_svg__a" width="65" height="15" x="0" y="17" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }}>
        <path fill="#fff" d="M0 17.907h65v14.092H0z"></path>
      </mask>
      <g mask="url(#goto_admin_Black_Yellow_svg__a)">
        <path fill="#FFE900" fillRule="evenodd" d="M.77 31.999 65 25.263l-.775-7.356-64.229 6.736z" clipRule="evenodd"></path>
      </g>
      <path fill="#000" fillRule="evenodd" d="M31.126 15.615a4.115 4.115 0 0 1-4.117-4.11 4.115 4.115 0 0 1 4.117-4.109 4.115 4.115 0 0 1 4.118 4.11 4.115 4.115 0 0 1-4.118 4.108m0-11.506c-4.085 0-7.412 3.287-7.412 7.397 0 4.076 3.328 7.396 7.412 7.396a7.394 7.394 0 0 0 7.412-7.397 7.373 7.373 0 0 0-7.412-7.396M54.98 15.615a4.115 4.115 0 0 1-4.118-4.11 4.115 4.115 0 0 1 4.118-4.109 4.115 4.115 0 0 1 4.118 4.11 4.115 4.115 0 0 1-4.118 4.108m0-11.506c-4.085 0-7.412 3.287-7.412 7.397 0 4.076 3.327 7.396 7.412 7.396a7.394 7.394 0 0 0 7.412-7.397 7.373 7.373 0 0 0-7.412-7.396" clipRule="evenodd"></path>
      <path fill="#000" fillRule="evenodd" d="M50.465 3.681V.395H35.641V3.68h5.764v14.826H44.7V3.68zM11.098 7.79v3.288h4.552c-1.05 2.755-3.054 4.537-5.376 4.537a6.16 6.16 0 0 1-4.348-1.809 6.15 6.15 0 0 1-1.812-4.372c0-1.709.692-3.221 1.812-4.339a6.16 6.16 0 0 1 4.348-1.808 6.18 6.18 0 0 1 4.381 1.808l2.34-2.334A9.47 9.47 0 0 0 10.273 0a9.45 9.45 0 0 0-6.687 2.761A9.4 9.4 0 0 0 .82 9.434a9.35 9.35 0 0 0 2.767 6.674c1.713 1.709 4.085 2.794 6.687 2.794 3.226 0 6.127-2.073 7.84-5.364v4.97h3.294V7.79z" clipRule="evenodd"></path>
    </svg>
  );
}