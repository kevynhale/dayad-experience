// ...rest of the file unchanged...

      {/* Favorites */}
      <MenuRow
        icon={<Star className="w-4 h-4" color={DARK_GREEN} />}
        label="Favorites"
        onClick={() => setFavoritesOpen((v) => !v)}
        open={favoritesOpen}
        hasChevron
        isExpandable
        selected={false}
      >
        {favoritesOpen && (
          <div className="flex flex-col items-center text-center text-gray-400 py-4">
            <Users className="w-10 h-10 mb-2" style={{ color: "rgba(0,0,0,.3)" }} />
            <span className="text-base">Your favorite contacts will appear here</span>
          </div>
        )}
      </MenuRow>
      {/* Spacer */}
      <div className="flex-1" />
      {/* Footer: Version */}
      <div className="px-4 py-3 text-xs text-gray-400 text-center border-t border-gray-200">
        Inbox v0.668.2
      </div>
    </aside>
  );
}