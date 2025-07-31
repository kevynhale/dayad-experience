import React, { useState, useRef, useLayoutEffect } from "react";
// ... (imports unchanged)

  // --- CLEANED UP ICON GROUP FOR DEFAULT BAR ---
  const defaultBar = (
    <div className="flex flex-col w-full">
      <div className="flex items-center w-full min-h-[40px]">
        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="relative w-56">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeWidth="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"/>
              </svg>
            </span>
            <input
              className="w-full pl-10 pr-3 py-2 rounded bg-gray-100 text-gray-700 placeholder-gray-500 focus:outline-none focus:bg-gray-100 border-0 shadow-none"
              placeholder="Search..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              type="text"
              aria-label="Search"
            />
          </div>
          <button
            className="text-black font-medium px-2 py-1 rounded hover:bg-gray-100 transition"
            onClick={handleSelectAllCheckbox}
          >
            Select all {total}
          </button>
        </div>
        <div className="flex-1" />
        {/* Divider to the left of the icon group */}
        <div className="flex items-center gap-0">
          <div className="h-6 w-px bg-gray-200 mr-2" />
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="text-blue-700 p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
              aria-label="Export"
            >
              <Download className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={`p-0.5 w-8 h-8 ${filterBarOpen ? "bg-blue-50 text-blue-700" : "text-blue-700 hover:bg-transparent focus:bg-transparent"}`}
              aria-label="Filter"
              onClick={() => setFilterBarOpen((v) => !v)}
            >
              <Filter className={`w-5 h-5 ${filterBarOpen ? "text-blue-700" : ""}`} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-blue-700 p-0.5 w-8 h-8 hover:bg-transparent focus:bg-transparent"
              aria-label="Modify table"
              onClick={() => setPanelOpen(true)}
            >
              <SlidersHorizontal className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
      {/* Padding and border between search row and filter bar */}
      {filterBarOpen && (
        <div className="pt-2">
          <div className="border-t border-gray-200" />
        </div>
      )}
      {/* Animated filter bar, more compact */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out`}
        style={{
          maxHeight: filterBarOpen ? 44 : 0,
          opacity: filterBarOpen ? 1 : 0,
        }}
      >
        <div className="flex items-center px-0 py-1">
          <Button
            variant="default"
            className="bg-black text-white hover:bg-gray-900 rounded px-4 py-2 text-base font-medium flex items-center gap-2"
            size="sm"
          >
            <Plus className="w-5 h-5 mr-1" />
            Add filter
          </Button>
        </div>
      </div>
    </div>
  );
  // --- END CLEANUP ---

// ...rest of file unchanged