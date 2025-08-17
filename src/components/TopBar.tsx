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
  Search,
  Phone,
} from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { useAccount } from "@/context/AccountContext";
import { useUser } from "@/context/UserContext";
import { useNavigate } from "react-router-dom";
import { ProfileDropdown } from "./ProfileDropdown";
import { useCall } from "@/hooks/useCall";

const pbxOptions = [
  "Search PBXs",
  "PBX 1",
  "PBX 2",
  "PBX 3",
];

function NineDotMenuIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <circle
            key={row * 3 + col}
            cx={6 + col * 6}
            cy={6 + row * 6}
            r={1.2}
          />
        ))
      )}
    </svg>
  );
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
  const [accountSearch, setAccountSearch] = useState("");
  const [appsMenuOpen, setAppsMenuOpen] = useState(false);
  const [appsMenuHoveredIdx, setAppsMenuHoveredIdx] = useState<number | null>(null);
  const { parkedCall } = useCall();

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
            <PopoverContent align="start" className="w-80 p-0 bg-white dark:bg-[#23272c] rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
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
          {parkedCall && (
            <Button variant="outline" className="flex items-center gap-2 text-sm font-medium">
              <Phone className="w-4 h-4" />
              1 parked call
            </Button>
          )}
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
              <Rocket className={`w-4 h-4 ${isSetupSelected ? "text-blue-600" : "text-black dark:text-white"}`} strokeWidth={2} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={`p-0 w-8 h-8 ${isCartSelected ? "bg-blue-50" : ""}`}
              aria-label="Cart"
              onClick={() => handlePanelIconClick("cart")}
            >
              <ShoppingCart className={`w-4 h-4 ${isCartSelected ? "text-blue-600" : "text-black dark:text-white"}`} strokeWidth={2} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={`p-0 w-8 h-8 ${isNotificationsSelected ? "bg-blue-50" : ""}`}
              aria-label="Notifications"
              onClick={() => handlePanelIconClick("notifications")}
            >
              <Bell className={`w-4 h-4 ${isNotificationsSelected ? "text-blue-600" : "text-black dark:text-white"}`} strokeWidth={2} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={`p-0 w-8 h-8 ${isHelpSelected ? "bg-blue-50" : ""}`}
              aria-label="Help"
              onClick={() => handlePanelIconClick("help")}
            >
              <HelpCircle className={`w-4 h-4 ${isHelpSelected ? "text-blue-600" : "text-black dark:text-white"}`} strokeWidth={2} />
            </Button>
            {/* 9-dot grid icon with popover menu */}
            <Popover open={appsMenuOpen} onOpenChange={setAppsMenuOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`p-0 w-8 h-8 ${appsMenuOpen ? "bg-blue-50" : ""}`}
                  aria-label="Apps"
                  tabIndex={0}
                >
                  <NineDotMenuIcon className={`w-4 h-4 ${appsMenuOpen ? "text-[#2c72de]" : "text-black dark:text-white"}`} />
                </Button>
              </PopoverTrigger>
              <PopoverContent
                align="end"
                sideOffset={8}
                className="p-2 bg-white dark:bg-[#23272c] border border-gray-200 dark:border-gray-700 shadow-lg rounded-lg w-60"
              >
                <div className="flex flex-col">
                  {appMenuItems.map((item, idx) =>
                    item.href && item.href.startsWith("/")
                      ? (
                        <a
                          key={item.label}
                          href={item.href}
                          className={`w-full text-left px-3 py-2 text-sm font-normal text-black transition rounded-md ${
                            appsMenuHoveredIdx === idx ? "bg-gray-100" : ""
                          }`}
                          style={{ textDecoration: "none" }}
                          tabIndex={0}
                          onMouseEnter={() => setAppsMenuHoveredIdx(idx)}
                          onMouseLeave={() => setAppsMenuHoveredIdx(null)}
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
                          className={`w-full text-left px-3 py-2 text-sm font-normal text-black transition rounded-md ${
                            appsMenuHoveredIdx === idx ? "bg-gray-100" : ""
                          }`}
                          tabIndex={0}
                          onMouseEnter={() => setAppsMenuHoveredIdx(idx)}
                          onMouseLeave={() => setAppsMenuHoveredIdx(null)}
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
                <Avatar className="w-8 h-8" presence={user.presence}>
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>
                    <UserCircle2 className="w-6 h-6 text-gray-400" />
                  </AvatarFallback>
                </Avatar>
              </button>
            </PopoverTrigger>
            <ProfileDropdown user={user} onClose={() => setProfileOpen(false)} />
          </Popover>
        </div>
      </header>
    </>
  );
}