import React, { useState } from "react";
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronRight, ExternalLink, Check, RefreshCw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAccount } from "@/context/AccountContext";
import { PresenceIndicator } from "./PresenceIndicator";
import { Presence, UserType } from "@/data/initialModel";
import { ServiceTicketModal } from "./ServiceTicketModal";
import { useUser } from "@/context/UserContext";
import { GoToGLogoIcon } from "./icons/GoToGLogoIcon";

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

type AppProfileDropdownProps = {
  user: UserType;
  onClose: () => void;
};

const presenceOptions: { value: Presence; label: string; color: string }[] = [
    { value: 'Available', label: 'Available', color: 'bg-green-500' },
    { value: 'Busy', label: 'Away', color: 'bg-yellow-500' },
    { value: 'Do not disturb', label: 'Do not disturb', color: 'bg-red-500' },
    { value: 'Appear offline', label: 'Appear offline', color: 'bg-gray-400' },
];

export function AppProfileDropdown({ user, onClose }: AppProfileDropdownProps) {
  const navigate = useNavigate();
  const { accounts, currentAccount, setCurrentAccount, updateAccountData, data } = useAccount();
  const [serviceTicketModalOpen, setServiceTicketModalOpen] = useState(false);

  const handleNavigate = (path: string) => {
    navigate(path);
    onClose();
  };

  const handleStatusChange = (newStatus: Presence) => {
    const updatedUsers = data.users.map(u => 
      u.id === user.id ? { ...u, presence: newStatus } : u
    );
    updateAccountData({ users: updatedUsers });
  };

  return (
    <>
      <DropdownMenuContent align="end" className="w-64 p-0 bg-white shadow-lg rounded-lg border border-gray-200 z-[120]">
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
            <DropdownMenuItem onSelect={() => handleNavigate('/goto-workspace')} className="flex items-center justify-between">
              <div className="flex items-center">
                <GoToGLogoIcon className="w-5 h-5 mr-2" />
                <span>GoTo Workspace</span>
              </div>
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger className="flex items-center w-full px-4 py-2 text-sm text-gray-900 hover:bg-gray-100 transition cursor-pointer">
                <span className="flex-1 text-left">Set status</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent className="w-48">
                  <DropdownMenuRadioGroup value={user.presence} onValueChange={(value) => handleStatusChange(value as Presence)}>
                    <DropdownMenuRadioItem value="auto" className="flex items-center justify-between">
                      Auto-update <RefreshCw className="w-4 h-4" />
                    </DropdownMenuRadioItem>
                    <DropdownMenuSeparator />
                    {presenceOptions.map(option => (
                      <DropdownMenuRadioItem key={option.value} value={option.value} className="flex items-center">
                        <span className={`w-2.5 h-2.5 rounded-full mr-2 ${option.color}`}></span>
                        {option.label}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Set status message</DropdownMenuItem>
                  <DropdownMenuItem>Set work schedule</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>

            <DropdownMenuSeparator className="my-1" />
            <div className="px-4 pt-2 pb-1 text-xs text-gray-500">Account</div>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger className="flex items-center w-full px-4 py-2 text-sm text-gray-900 hover:bg-gray-100 transition cursor-pointer">
                <span className="flex-1 text-left truncate">{currentAccount}</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent className="w-60">
                  {accounts.map(account => (
                    <DropdownMenuItem key={account} onSelect={() => setCurrentAccount(account)}>
                      {account}
                      {account === currentAccount && <Check className="w-4 h-4 ml-auto" />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>

            <DropdownMenuSeparator className="my-1" />
            <DropdownMenuItem className="flex items-center justify-between">
              <span>Edit Profile</span>
              <ExternalLink className="w-4 h-4 text-gray-400" />
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => handleNavigate('/app/settings/keyboard-shortcuts')}>
              Keyboard shortcuts
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => handleNavigate('/app/settings')}>
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setServiceTicketModalOpen(true)}>
              Contact my admin
            </DropdownMenuItem>
            <DropdownMenuSeparator className="my-1" />
            <DropdownMenuItem>
              Sign out
            </DropdownMenuItem>
          </div>
          <div className="border-t border-gray-200" />
          <div className="px-4 py-3 text-xs text-gray-400">
            <div>GoTo 0.679.3</div>
            <div>Agent state sync enabled</div>
          </div>
        </div>
      </DropdownMenuContent>
      <ServiceTicketModal open={serviceTicketModalOpen} onOpenChange={setServiceTicketModalOpen} />
    </>
  );
}