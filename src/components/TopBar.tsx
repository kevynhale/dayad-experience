// ...all previous imports and code remain unchanged...

export function TopBar({ setupOpen, setSetupOpen, onOpenPanel, onOpenGoPilotPanel }: TopBarProps) {
  // ...all previous hooks and logic remain unchanged...

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white dark:bg-[#181c20] border-b border-gray-200 dark:border-[#23272c]">
        <div className="flex items-center h-14 px-4 gap-4">
          {/* ...other header content... */}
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
            <PopoverContent
              align="end"
              className="w-80 p-0 shadow-lg rounded-xl dark:bg-[#23272c] z-[120]"
              style={{ zIndex: 120 }}
            >
              <div className="flex flex-col">
                {/* User info and menu items remain unchanged */}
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
                {/* ...rest of the menu... */}
                <div className="flex flex-col py-1 relative">
                  {/* ...theme popover and other menu items... */}
                </div>
                <div className="border-t border-gray-200 dark:border-[#23272c]" />
                <div className="px-5 py-2 text-xs text-gray-400 dark:text-gray-500">Version: 1.249.0</div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </header>
    </>
  );
}