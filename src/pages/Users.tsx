import React, { useState, useRef, useLayoutEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Download,
  Filter,
  Plus,
  Info,
  RefreshCw,
  Phone,
  Video,
  Monitor,
  Users as UsersIcon,
  Trash2,
  MoreVertical,
  SlidersHorizontal,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { SquareCheckbox } from "@/components/SquareCheckbox";
import { ColumnSettingsPanel } from "@/components/ColumnSettingsPanel";

// ... (rest of the file unchanged above)

  const defaultBar = (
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
      {/* Icon group with divider and minimal padding */}
      <div className="flex items-center gap-0 flex-shrink-0">
        <div className="h-6 w-px bg-gray-200 mx-2" />
        <Button
          variant="ghost"
          size="icon"
          className="text-blue-600 hover:bg-transparent focus:bg-transparent p-1 mx-0"
          style={{ minWidth: 32, minHeight: 32 }}
        >
          <Download className="w-6 h-6" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-blue-600 hover:bg-transparent focus:bg-transparent p-1 mx-0"
          style={{ minWidth: 32, minHeight: 32 }}
        >
          <Filter className="w-6 h-6" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-blue-600 hover:bg-transparent focus:bg-transparent p-1 mx-0"
          style={{ minWidth: 32, minHeight: 32 }}
          onClick={() => setPanelOpen(true)}
          aria-label="Modify table"
        >
          <SlidersHorizontal className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );

// ... (rest of the file unchanged below)