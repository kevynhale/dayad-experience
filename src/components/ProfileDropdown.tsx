import React, { useState, useEffect } from "react";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  UserCircle2,
  Moon,
  ChevronRight,
  Check,
  Circle,
  Download as DownloadIcon,
  User as UserIcon,
  ExternalLink,
  LogOut,
} from "lucide-react";
import { GoToGLogoIcon } from "./icons/GoToGLogoIcon";
import { useSessionRecording } from "@/context/SessionRecordingContext";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { downloadSession } from "@/lib/sessionUtils";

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

type ProfileDropdownProps = {
  user: { name: string; email: string; avatar: string };
  onClose: () => void;
};

export function ProfileDropdown({ user, onClose }: ProfileDropdownProps) {
  const navigate = useNavigate();
  const { isRecording, startRecording, stopRecording, recordedSessions } = useSessionRecording();
  const [theme, setTheme] = useState(getInitialTheme);
  const [themePopoverOpen, setThemePopoverOpen] = useState(false);

  useEffect(() => {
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

  const handleDownloadLastSession = () => {
    if (recordedSessions.length > 0) {
      downloadSession(recordedSessions[0]);
    }
  };

  return (
    <PopoverContent align="end" className="w-80 p-0 bg-white dark:bg-[#23272c] shadow-lg rounded-xl border border-gray-200 dark:border-gray-700 z-[120]">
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
          <button
            className="flex items-center w-full px-5 py-3 text-base text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-[#23272c] transition group"
            type="button"
            onClick={() => { navigate('/goto-workspace'); onClose(); }}
          >
            <span className="mr-3">
              <GoToGLogoIcon className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white" />
            </span>
            <span className="flex-1 text-left">GoTo Workspace</span>
          </button>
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
                  startRecording();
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
  );
}