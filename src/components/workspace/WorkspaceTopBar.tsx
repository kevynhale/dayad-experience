import React, { useState } from 'react';
import { GoToLogo } from '@/components/GoToLogo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useUser } from '@/context/UserContext';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Link } from 'react-router-dom';
import { GridIcon } from '@/components/icons/GridIcon';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { Sun, Moon, Laptop, Settings, MessageCircle, LogOut } from "lucide-react";
import { UserSettingsModal } from "./UserSettingsModal";

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

const THEME_OPTIONS = [
  { label: "Light", value: "light", icon: <Sun className="w-4 h-4 mr-2" /> },
  { label: "Dark", value: "dark", icon: <Moon className="w-4 h-4 mr-2" /> },
  { label: "Auto", value: "auto", icon: <Laptop className="w-4 h-4 mr-2" /> },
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

export function WorkspaceTopBar() {
  const { currentUser } = useUser();
  const user = currentUser || { name: 'User', avatar: '' };

  const [theme, setTheme] = useState<"light" | "dark" | "auto">(getInitialTheme());
  const [userSettingsOpen, setUserSettingsOpen] = useState(false);

  // Apply theme on change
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

  return (
    <>
      <header className="w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center h-[46px] px-4 flex-shrink-0">
        <GoToLogo width="64" />
        <span className="ml-2 text-lg font-medium text-gray-900 dark:text-white">Workspace</span>
        <div className="flex-1" />

        <Popover>
          <PopoverTrigger asChild>
            <button
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 mr-2"
              aria-label="App switcher"
            >
              <GridIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-48 p-1">
            <Link to="/" className="block w-full text-left px-3 py-2 text-sm rounded-md hover:bg-gray-100 dark:hover:bg-gray-800">
              GoTo Admin
            </Link>
            <Link to="/app" className="block w-full text-left px-3 py-2 text-sm rounded-md hover:bg-gray-100 dark:hover:bg-gray-800">
              GoTo App
            </Link>
          </PopoverContent>
        </Popover>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ml-2 w-8 h-8 rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-blue-500" aria-label="Open profile menu" type="button">
              <Avatar className="w-8 h-8">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 p-0 bg-white dark:bg-gray-900 shadow-lg rounded-xl border border-gray-200 dark:border-gray-700 z-[120]">
            <div className="flex flex-col py-2">
              <div className="flex items-center gap-3 px-5 pt-4 pb-2">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="text-lg">{getInitials(user.name)}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-base text-gray-900 dark:text-white">{user.name}</div>
                </div>
              </div>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuRadioGroup value={theme} onValueChange={v => setTheme(v as "light" | "dark" | "auto")}>
                <DropdownMenuItem disabled className="text-xs text-gray-500 px-5 py-1">Theme</DropdownMenuItem>
                {THEME_OPTIONS.map(opt => (
                  <DropdownMenuRadioItem key={opt.value} value={opt.value} className="flex items-center px-5 py-2">
                    {opt.icon}
                    {opt.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuItem className="px-5 py-2 flex items-center" onSelect={() => setUserSettingsOpen(true)}>
                <Settings className="w-4 h-4 mr-2" />
                User settings
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuItem className="px-5 py-2 flex items-center">
                <MessageCircle className="w-4 h-4 mr-2" />
                Give feedback
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuItem className="px-5 py-2 flex items-center text-red-600">
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </DropdownMenuItem>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>
      <UserSettingsModal open={userSettingsOpen} onClose={() => setUserSettingsOpen(false)} />
    </>
  );
}