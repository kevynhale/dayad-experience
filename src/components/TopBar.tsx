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
import { useNavigate, Link } from "react-router-dom";

// ...rest of the file unchanged...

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

  // ...rest of the file unchanged...

                <div className="flex flex-col py-1" style={{ minWidth: 180 }}>
                  {appMenuItems.map((item) => (
                    item.label === "Web" ? (
                      <Link
                        key={item.label}
                        to="/app"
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
                          display: "block",
                          textDecoration: "none",
                        }}
                        tabIndex={0}
                        onClick={() => setAppsMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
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
                  ))}
                </div>