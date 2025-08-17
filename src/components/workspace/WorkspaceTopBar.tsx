import React from 'react';
import { GoToLogo } from '@/components/GoToLogo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useUser } from '@/context/UserContext';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Link } from 'react-router-dom';
import { GridIcon } from '@/components/icons/GridIcon';

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

export function WorkspaceTopBar() {
  const { currentUser } = useUser();
  const user = currentUser || { name: 'User', avatar: '' };

  return (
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

      <Avatar className="w-8 h-8">
        <AvatarImage src={user.avatar} alt={user.name} />
        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
      </Avatar>
    </header>
  );
}