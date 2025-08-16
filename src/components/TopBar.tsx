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
  Database,
  Circle,
  Download as DownloadIcon,
} from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { useAccount } from "@/context/AccountContext";
import { useUser } from "@/context/UserContext";
import { useNavigate } from "react-router-dom";
import { useSessionRecording } from "@/context/SessionRecordingContext";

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

function ProfileDropdown({
  open,
  anchorRef,
  onClose,
  user,
  accountName,
}: {
  open: boolean;
  anchorRef: React.RefObject<HTMLDivElement>;
  onClose: () => void;
  user: { name: string; avatar: string; online: boolean };
  accountName: string;
}) {
  const navigate = useNavigate();
  const { isRecording, showRecordingUI, stopRecording, recordedSessions } = useSessionRecording();
  // Position dropdown under avatar
  const [pos, setPos] = React.useState<{ top: number; left: number } | null>(null);

  React.useLayoutEffect(() => {
    if (open && anchorRef.current) {
      const rect = anchorRef.current.getBoundingClientRect();
      setPos({
        top: rect.bottom + 6,
        left: rect.right - 260,
      });
    }
  }, [open, anchorRef]);

  if (!open || !pos) return null;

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

  return (
    <div
      className="fixed z-50 bg-white rounded-xl shadow-2xl border border-gray-100"
      style={{
        top: pos.top,
        left: pos.left,
        minWidth: 220,
        maxWidth: 260,
        width: 260,
        padding: 0,
        overflow: "hidden",
      }}
      tabIndex={-1}
      role="menu"
    >
      {/* User info */}
      <div className="flex flex-col items-center pt-4 pb-1 px-4">
        <div className="relative">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-11 h-11 rounded-full object-cover border border-gray-200"
          />
          {/* Online dot */}
          <span className="absolute bottom-0.5 right-0.5 w-3 h-3 bg-white rounded-full flex items-center justify-center">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full border-2 border-white" />
          </span>
        </div>
        <div className="mt-1 text-base font-semibold text-black">{user.name}</div>
        <div className="text-xs text-gray-600 mb-1">Available</div>
      </div>
      {/* Set status */}
      <button
        className="flex items-center justify-between w-full px-4 py-2 text-sm text-black hover:bg-gray-100 transition-colors"
        style={{ background: "none", border: "none", outline: "none", cursor: "pointer" }}
        tabIndex={0}
        type="button"
      >
        <span>Set status</span>
        <ChevronRight className="w-4 h-4 text-gray-400" />
      </button>
      <div className="border-t border-gray-200" />
      {/* Account section */}
      <div className="px-4 pt-2 pb-1">
        <div className="text-[10px] font-semibold text-gray-500 mb-1">Account</div>
        <button
          className="flex items-center justify-between w-full text-sm text-black hover:bg-gray-100 transition-colors rounded px-0 py-1"
          style={{ background: "none", border: "none", outline: "none", cursor: "pointer" }}
          tabIndex={0}
          type="button"
        >
          <span className="truncate max-w-[120px] text-left">{accountName}</span>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </button>
      </div>
      <div className="border-t border-gray-200" />
      {/* Menu items */}
      <div className="flex flex-col px-0 py-0">
        <div className="flex items-center w-full px-4 py-2 text-sm text-black hover:bg-gray-100 transition-colors">
          <button
            className="flex items-center flex-1"
            style={{ background: "none", border: "none", outline: "none", cursor: "pointer" }}
            tabIndex={0}
            type="button"
            onClick={() => {
              if (isRecording) {
                stopRecording();
              } else {
                showRecordingUI();
              }
            }}
          >
            <Circle className={`w-4 h-4 mr-2 ${isRecording ? 'text-red-500 fill-current' : 'text-gray-500'}`} />
            <span className="flex-1 text-left">{isRecording ? 'Stop Recording' : 'Start Recording'}</span>
          </button>
          <Button
            variant="ghost"
            size="icon"
            className="w-8 h-8 -mr-2"
            onClick={handleDownloadLastSession}
            disabled={recordedSessions.length === 0}
          >
            <DownloadIcon className="w-5 h-5 text-gray-700" />
          </Button>
        </div>
        <button
          className="flex items-center w-full px-4 py-2 text-sm text-black hover:bg-gray-100 transition-colors"
          style={{ background: "none", border: "none", outline: "none", cursor: "pointer" }}
          tabIndex={0}
          type="button"
          onClick={() => { navigate('/demo-data'); onClose(); }}
        >
          <Database className="w-4 h-4 mr-2 text-gray-500" />
          <span className="flex-1 text-left">Demo Data</span>
        </button>
        <button
          className="flex items-center w-full px-4 py-2 text-sm text-black hover:bg-gray-100 transition-colors"
          style={{ background: "none", border: "none", outline: "none", cursor: "pointer" }}
          tabIndex={0}
          type="button"
        >
          <span className="flex-1 text-left">Edit Profile</span>
          <ExternalLink className="w-4 h-4 ml-2 text-gray-500" />
        </button>
        <button
          className="flex items-center w-full px-4 py-2 text-sm text-black hover:bg-gray-100 transition-colors"
          style={{ background: "none", border: "none", outline: "none", cursor: "pointer" }}
          tabIndex={0}
          type="button"
        >
          <span className="flex-1 text-left">Keyboard shortcuts</span>
        </button>
        <Link
          to="/app/settings"
          className="flex items-center w-full px-4 py-2 text-sm text-black hover:bg-gray-100 transition-colors"
          style={{ background: "none", border: "none", outline: "none", cursor: "pointer" }}
          tabIndex={0}
          onClick={onClose}
        >
          <span className="flex-1 text-left">Settings</span>
        </Link>
        <button
          className="flex items-center w-full px-4 py-2 text-sm text-black hover:bg-gray-100 transition-colors"
          style={{ background: "none", border: "none", outline: "none", cursor: "pointer" }}
          tabIndex={0}
          type="button"
        >
          <span className="flex-1 text-left">Contact my admin</span>
        </button>
      </div>
      <div className="border-t border-gray-200" />
      {/* Sign out */}
      <button
        className="flex items-center w-full px-4 py-2 text-sm text-black hover:bg-gray-100 transition-colors"
        style={{ background: "none", border: "none", outline: "none", cursor: "pointer" }}
        tabIndex={0}
        type="button"
      >
        <span className="flex-1 text-left">Sign out</span>
      </button>
      <div className="border-t border-gray-200" />
      {/* Version info */}
      <div className="px-4 py-2 text-[10px] text-gray-500 font-semibold">
        GoTo 0.679.3
        <div className="font-normal text-gray-400">Agent state sync enabled</div>
      </div>
    </div>
  );
}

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
  const { currentUser } = useUser();
  const { isRecording, showRecordingUI, stopRecording, recordedSessions } = useSessionRecording();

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
    { label: "Administration", href: "/" },
    { label: "Analytics", href: "#" },
    { label: "Web", href: "/app" }, // <-- updated to link to /app
    { label: "Billing", href: "#" },
    { label: "GoTo Meeting", href: "#" },
    { label: "Integrations", href: "#" },
    { label: "GoTo Webinar", href: "#" },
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

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white dark:bg-[#181c20] border-b border-gray-200 dark:border-[#23272c]">
        <div className="flex items-center h-[46px] px-4 gap-4" style={{ minHeight: 46 }}>
          <GoToLogo width="64" />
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
                          className="w-full text-left px-[18px] py-[10px] text-[15px] font-normal text-black hover:bg-gray-50 focus:bg-gray-100 transition rounded-none"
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
                            e.preventDefault();
                            setAppsMenuOpen(false);
                            navigate(item.href);
                          }}
                        >
                          {item.label}
                        </a>
                      )
                      : (
                        <button
                          key={item.label}
                          className="w-full text-left px-[18px] py-[10px] text-[15px] font-normal text-black hover:bg-gray-50 focus:bg-gray-100 transition rounded-none"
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
                  <div className="flex items-center w-full px-5 py-3 text-base text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-[#23272c] transition group">
                    <button
                      className="flex items-center flex-1"
                      type="button"
                      onClick={() => {
                        if (isRecording) {
                          stopRecording();
                        } else {
                          showRecordingUI();
                        }
                      }}
                    >
                      <span className="mr-3">
                        <Circle className={`w-5 h-5 ${isRecording ? 'text-red-500 fill-current' : 'text-gray-700 dark:text-gray-300'} group-hover:text-black dark:group-hover:text-white`} />
                      </span>
                      <span className="flex-1 text-left">{isRecording ? 'Stop Recording' : 'Start Recording'}</span>
                    </button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-8 h-8 -mr-2"
                      onClick={handleDownloadLastSession}
                      disabled={recordedSessions.length === 0}
                    >
                      <DownloadIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                    </Button>
                  </div>
                  <button
                    className="flex items-center w-full px-5 py-3 text-base text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-[#23272c] transition group"
                    type="button"
                    onClick={() => { navigate('/demo-data'); setProfileOpen(false); }}
                  >
                    <span className="mr-3">
                      <Database className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white" />
                    </span>
                    <span className="flex-1 text-left">Demo Data</span>
                  </button>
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
                    className="flex items-center w-full px-5 py-3 text-base text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-[#23272c] transition group"
                    type="button"
                  >
                    <span className="mr-3">
                      <LogOut className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white" />
                    </span>
                    <span className="flex-1 text-left">Sign out</span>
                  </button>
                </div>
                <div className="border-t border-gray-200 dark:border-[#23272c]" />
                <div className="px-5 py-2 text-xs text-gray-400 dark:text-gray-500">Version: 1.249.0</div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </header>
    </>
  );
}