import React from "react";
import { PopoverContent } from "@/components/ui/popover";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronRight, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAccount } from "@/context/AccountContext";
import { PresenceIndicator } from "./PresenceIndicator";
import { Presence } from "@/data/initialModel";

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

type AppProfileDropdownProps = {
  user: { name: string; email: string; avatar: string; presence?: Presence };
  onClose: () => void;
};

export function AppProfileDropdown({ user, onClose }: AppProfileDropdownProps) {
  const navigate = useNavigate();
  const { currentAccount } = useAccount();

  const handleNavigate = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <PopoverContent align="end" className="w-64 p-0 bg-white shadow-lg rounded-lg border border-gray-200 z-[120]">
      <div className="flex flex-col">
        {/* User info */}
        <div className="flex flex-col items-center gap-1 px-5 pt-5 pb-4">
          <div className="relative">
            <Avatar className="w-16 h-16">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="text-2xl">{getInitials(user.name)}</AvatarFallback>
            </Avatar>
            {user.presence && (
              <div className="absolute bottom-0 right-0">
                <PresenceIndicator presence={user.presence} />
              </div>
            )}
          </div>
          <div className="font-semibold text-lg text-gray-900">{user.name}</div>
          <div className="text-sm text-gray-500">{user.presence || 'Offline'}</div>
        </div>
        
        {/* Menu items */}
        <div className="flex flex-col py-1">
          <button className="flex items-center w-full px-4 py-2 text-sm text-gray-900 hover:bg-gray-100 transition">
            <span className="flex-1 text-left">Set status</span>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>
          <div className="border-t border-gray-200 my-1" />
          <div className="px-4 pt-2 pb-1 text-xs text-gray-500">Account</div>
          <button className="flex items-center w-full px-4 py-2 text-sm text-gray-900 hover:bg-gray-100 transition">
            <span className="flex-1 text-left truncate">{currentAccount}</span>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>
          <div className="border-t border-gray-200 my-1" />
          <button className="flex items-center w-full px-4 py-2 text-sm text-gray-900 hover:bg-gray-100 transition">
            <span className="flex-1 text-left">Edit Profile</span>
            <ExternalLink className="w-4 h-4 text-gray-400" />
          </button>
          <button className="w-full text-left px-4 py-2 text-sm text-gray-900 hover:bg-gray-100 transition" onClick={() => handleNavigate('/app/settings/keyboard-shortcuts')}>
            Keyboard shortcuts
          </button>
          <button className="w-full text-left px-4 py-2 text-sm text-gray-900 hover:bg-gray-100 transition" onClick={() => handleNavigate('/app/settings')}>
            Settings
          </button>
          <button className="w-full text-left px-4 py-2 text-sm text-gray-900 hover:bg-gray-100 transition">
            Contact my admin
          </button>
          <div className="border-t border-gray-200 my-1" />
          <button className="w-full text-left px-4 py-2 text-sm text-gray-900 hover:bg-gray-100 transition">
            Sign out
          </button>
        </div>
        <div className="border-t border-gray-200" />
        <div className="px-4 py-3 text-xs text-gray-400">
          <div>GoTo 0.679.3</div>
          <div>Agent state sync enabled</div>
        </div>
      </div>
    </PopoverContent>
  );
}