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

// ...rest of the file unchanged...

export function TopBar({ setupOpen, setSetupOpen, onOpenPanel, onOpenGoPilotPanel }: TopBarProps) {
  // ...existing code...
  const navigate = useNavigate();
  // ...existing code...

  // App menu items (from screenshot)
  const appMenuItems = [
    { label: "GoTo Meeting", href: "#" },
    { label: "GoTo Webinar", href: "#" },
    { label: "Administration", href: "#" },
    { label: "Analytics", href: "#" },
    { label: "Integrations", href: "#" },
    // "Web" will open /app in the same tab
    { label: "Web", href: "/app", external: false },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white dark:bg-[#181c20] border-b border-gray-200 dark:border-[#23272c]">
        {/* ...rest of the header... */}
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
                    item.label === "Web" ? (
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
                        onClick={() => {
                          setAppsMenuOpen(false);
                          navigate("/app");
                        }}
                      >
                        {item.label}
                      </button>
                    ) : (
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
        {/* ...rest of the header... */}
      </header>
    </>
  );
}