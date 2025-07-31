import React, { useState, useRef, useLayoutEffect } from "react";
// ...other imports unchanged

// ...all code above unchanged

  // --- CLEANED UP ICON GROUP FOR DEFAULT BAR ---
  const defaultBar = (
    <div className="flex flex-col w-full">
      {/* Search row with consistent vertical padding */}
      <div className="flex items-center w-full min-h-[40px] py-3">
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
      {/* Divider with consistent margin */}
      {filterBarOpen && (
        <div className="my-2">
          <div className="border-t border-gray-200" />
        </div>
      )}
      {/* Animated filter bar, more compact, with consistent margin below */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out mb-2`}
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

  return (
    <div className="flex flex-row h-full w-full items-stretch relative min-w-0">
      <div className="relative flex-1 min-w-0 h-full">
        <div
          className="flex flex-col min-h-0 min-w-0 h-full transition-all duration-300 ease-in-out"
          style={{
            marginRight: panelOpen ? PANEL_WIDTH : 0,
          }}
        >
          <div
            ref={headerRef}
            className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-transparent z-10"
            style={{ maxWidth: "100vw" }}
          >
            <div className="flex items-center justify-between mb-4 gap-4 flex-wrap max-w-full">
              <h1 className="text-3xl font-bold">Users</h1>
              <Button className="bg-black text-white hover:bg-gray-900 flex items-center gap-2 px-4 py-2 rounded" size="sm">
                <Plus className="w-5 h-5 mr-1" />
                Add user
              </Button>
            </div>
            <div className="mb-2 max-w-full">
              {selected.length > 0 ? selectionBar : defaultBar}
            </div>
          </div>
          {/* Consistent margin above the table */}
          <div className="flex flex-col flex-1 min-h-0 px-6 pb-6 min-w-0">
            <div
              className="flex-1 min-h-0 bg-white rounded overflow-x-auto w-full max-w-full min-w-0 mb-2"
              style={{
                transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
              }}
            >
              <table className="w-full text-sm" style={{ minWidth: 900 }}>
                {/* ...table content unchanged... */}
                {/* (rest of the file remains unchanged) */}
              </table>
            </div>
            {/* Sticky Pagination */}
            <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-10 flex items-center justify-between mt-2 flex-wrap gap-2 px-0 py-3">
              {/* ...pagination unchanged... */}
            </div>
          </div>
        </div>
        {/* Always render the panel, but slide it in/out */}
        <div
          className="absolute top-0 right-0 h-full transition-transform duration-300 ease-in-out"
          style={{
            width: PANEL_WIDTH,
            zIndex: 10,
            transform: panelOpen ? "translateX(0)" : `translateX(${PANEL_WIDTH}px)`,
            pointerEvents: panelOpen ? "auto" : "none",
          }}
        >
          <ColumnSettingsPanel
            open={panelOpen}
            onOpenChange={setPanelOpen}
            visible={visible}
            onToggle={handleToggleColumn}
            onReset={handleResetColumns}
            density={density}
            onDensityChange={setDensity}
            columnOrder={columnOrder}
            onColumnOrderChange={setColumnOrder}
          />
        </div>
      </div>
    </div>
  );
}

export { UserTable };
export default UserTable;