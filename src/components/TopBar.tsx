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
} from "lucide-react";
import React, { useState } from "react";

const pbxOptions = [
  "Search PBXs",
  "PBX 1",
  "PBX 2",
  "PBX 3",
];

const accountOptions = [
  "Honest Don's Used Cars",
  "Acme Corp",
  "Globex Inc",
];

const THEME_OPTIONS = [
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
  { label: "Auto (syncs with OS settings)", value: "auto" },
];

export function TopBar() {
  const [selectedPBX, setSelectedPBX] = useState(pbxOptions[0]);
  const [selectedAccount, setSelectedAccount] = useState(accountOptions[0]);
  const [accountOpen, setAccountOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [themePopoverOpen, setThemePopoverOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark" | "auto">("light");

  // Hardcoded user info for demo
  const user = {
    name: "Kevyn Hale",
    email: "kevyn.hale@goto.com",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-200">
      <div className="flex items-center h-14 px-4 gap-4">
        {/* GoTo Logo */}
        <GoToLogo />
        {/* Admin label */}
        <span className="ml-2 text-lg font-medium text-gray-900">Admin</span>
        {/* Divider */}
        <div className="mx-4 h-8 border-l border-gray-300" />
        {/* PBX Select */}
        <select
          className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-white min-w-[170px]"
          value={selectedPBX}
          onChange={e => setSelectedPBX(e.target.value)}
        >
          {pbxOptions.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
        {/* Account Selector */}
        <Popover open={accountOpen} onOpenChange={setAccountOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              className="ml-2 px-2 py-1.5 text-base font-normal text-black hover:bg-gray-100 flex items-center gap-2"
              aria-label="Select account"
            >
              <span>{selectedAccount}</span>
              <ChevronDown className="w-4 h-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-56 p-0">
            <div className="py-2">
              {accountOptions.map((account) => (
                <button
                  key={account}
                  className={`w-full text-left px-4 py-2 hover:bg-gray-100 ${
                    selectedAccount === account ? "bg-gray-50 font-semibold" : ""
                  }`}
                  onClick={() => {
                    setSelectedAccount(account);
                    setAccountOpen(false);
                  }}
                >
                  {account}
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>
        {/* Spacer */}
        <div className="flex-1" />
        {/* Ask GoPilot Button */}
        <Button
          variant="ghost"
          className="flex items-center gap-2 px-3 py-1.5 font-medium text-sm"
        >
          <PlusSquare className="w-5 h-5 text-pink-500" />
          <span
            className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent"
          >
            Ask GoPilot
          </span>
        </Button>
        {/* Icons - match screenshot: rocket, cart, bell, question, grid */}
        <div className="flex items-center gap-2 ml-2">
          <Button variant="ghost" size="icon" className="p-0 w-8 h-8" aria-label="Rocket">
            <Rocket className="w-5 h-5 text-black" strokeWidth={2} />
          </Button>
          <Button variant="ghost" size="icon" className="p-0 w-8 h-8" aria-label="Cart">
            <ShoppingCart className="w-5 h-5 text-black" strokeWidth={2} />
          </Button>
          <Button variant="ghost" size="icon" className="p-0 w-8 h-8" aria-label="Notifications">
            <Bell className="w-5 h-5 text-black" strokeWidth={2} />
          </Button>
          <Button variant="ghost" size="icon" className="p-0 w-8 h-8" aria-label="Help">
            <HelpCircle className="w-5 h-5 text-black" strokeWidth={2} />
          </Button>
          <Button variant="ghost" size="icon" className="p-0 w-8 h-8" aria-label="Apps">
            <Grid className="w-5 h-5 text-black" strokeWidth={2} />
          </Button>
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
          <PopoverContent align="end" className="w-80 p-0 shadow-lg rounded-xl">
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
                  <div className="font-semibold text-lg text-gray-900">{user.name}</div>
                  <div className="text-sm text-gray-500">{user.email}</div>
                </div>
              </div>
              <div className="border-t border-gray-200" />
              {/* Menu items */}
              <div className="flex flex-col py-1 relative">
                {/* Theme popover */}
                <Popover open={themePopoverOpen} onOpenChange={setThemePopoverOpen}>
                  <PopoverTrigger asChild>
                    <button
                      className="flex items-center w-full px-5 py-3 text-base text-gray-900 hover:bg-gray-100 transition group"
                      type="button"
                      onClick={() => setThemePopoverOpen((v) => !v)}
                    >
                      <span className="mr-3">
                        <Moon className="w-5 h-5 text-gray-700 group-hover:text-black" />
                      </span>
                      <span className="flex-1 text-left">Theme</span>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent
                    align="start"
                    side="left"
                    sideOffset={8}
                    className="w-64 p-0 shadow-lg rounded-md"
                  >
                    <div className="flex flex-col py-2">
                      {THEME_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          className={`flex items-center w-full px-4 py-2 text-base text-gray-900 hover:bg-gray-100 transition ${
                            theme === opt.value ? "bg-gray-100 font-semibold" : ""
                          }`}
                          type="button"
                          onClick={() => {
                            setTheme(opt.value as "light" | "dark" | "auto");
                            setThemePopoverOpen(false);
                          }}
                        >
                          <span className="w-5 flex items-center justify-center mr-2">
                            {theme === opt.value ? (
                              <Check className="w-4 h-4 text-black" />
                            ) : null}
                          </span>
                          <span>{opt.label}</span>
                        </button>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>
                <button
                  className="flex items-center w-full px-5 py-3 text-base text-gray-900 hover:bg-gray-100 transition group"
                  type="button"
                >
                  <span className="mr-3">
                    <UserIcon className="w-5 h-5 text-gray-700 group-hover:text-black" />
                  </span>
                  <span className="flex-1 text-left">Manage profile</span>
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </button>
                <button
                  className="flex items-center w-full px-5 py-3 text-base text-gray-900 hover:bg-gray-100 transition group"
                  type="button"
                >
                  <span className="mr-3">
                    <LogOut className="w-5 h-5 text-gray-700 group-hover:text-black" />
                  </span>
                  <span className="flex-1 text-left">Sign out</span>
                </button>
              </div>
              <div className="border-t border-gray-200" />
              <div className="px-5 py-2 text-xs text-gray-400">Version: 1.249.0</div>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
}