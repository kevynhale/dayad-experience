import React from 'react';
import { GoToLogo } from '@/components/GoToLogo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { profileImage, container, heading2 } from '@/styles/astroBloomClasses';
import { astroBloomColors } from '@/styles/astroBloomDesignSystem';
import { useUser } from '@/context/UserContext';

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

export function WorkspaceTopBar() {
  const { currentUser } = useUser();
  const user = currentUser || { name: 'User', avatar: '' };

  return (
    <header className={`w-full bg-[${astroBloomColors.white}] border-b border-gray-200 flex items-center h-[56px] px-6 shadow-md`}>
      <GoToLogo width="64" />
      <span className={`ml-2 text-lg font-bold text-[${astroBloomColors.primary}] font-montserrat`}>AstroBloom Workspace</span>
      <div className="flex-1" />
      <Avatar className={`w-8 h-8 ${profileImage}`}>
        <AvatarImage src={user.avatar} alt={user.name} />
        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
      </Avatar>
    </header>
  );
}