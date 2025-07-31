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

export function TopBar() {
  const [selectedPBX, setSelectedPBX] = useState(pbxOptions[0]);
  const [selectedAccount, setSelectedAccount] = useState(accountOptions[0]);
  const [accountOpen, setAccountOpen] = useState(false);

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
        {/* User Avatar */}
        <Avatar className="ml-2 w-8 h-8">
          <AvatarImage src="https://randomuser.me/api/portraits/men/32.jpg" alt="User" />
          <AvatarFallback>
            <UserCircle2 className="w-6 h-6 text-gray-400" />
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}