import React, { useState } from "react";
import { X, CornerUpLeft, CornerUpRight, BarChart2, ChevronDown } from "lucide-react";
import { GoToGLogo } from "@/components/GoToGLogo";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

type Props = {
  name: string;
  extension: string;
  onClose?: () => void;
  canSave?: boolean;
  onSave?: () => void;
  saving?: boolean;
};

export function DialPlanEditorTopBar({ name, extension, onClose, canSave = false, onSave, saving = false }: Props) {
  const [fileOpen, setFileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#23272c] flex items-center border-b border-gray-700 select-none" style={{ minHeight: 36, height: 40 }}>
      {/* Left: Logo and menu */}
      <div className="flex items-center h-full pl-2 pr-1 gap-1 min-w-0">
        <GoToGLogo size={26} />
        <span className="ml-1 text-white text-xs font-semibold tracking-tight whitespace-nowrap">Dial Plan</span>
        <nav className="flex items-center gap-2 ml-2">
          {/* File menu with dropdown */}
          <DropdownMenu open={fileOpen} onOpenChange={setFileOpen}>
            <DropdownMenuTrigger asChild>
              <button
                className="text-white text-xs font-medium cursor-pointer hover:text-gray-300 px-1 py-0.5 rounded focus:outline-none relative"
                style={{ minWidth: 22 }}
                type="button"
                tabIndex={0}
              >
                File
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              sideOffset={6}
              className="min-w-[180px] rounded-2xl shadow-xl border border-gray-200 bg-white py-2 px-0"
              style={{ padding: 0 }}
            >
              <DropdownMenuItem className="flex items-center justify-between px-4 py-2 text-xs text-black font-normal cursor-pointer hover:bg-gray-50">
                <span>Next dial plan</span>
                <span className="text-gray-400 text-xs ml-4">⌘→</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="flex items-center justify-between px-4 py-2 text-xs text-gray-400 font-normal cursor-not-allowed"
                disabled
              >
                <span>Previous dial plan</span>
                <span className="text-gray-300 text-xs ml-4">⌘←</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-1" />
              <DropdownMenuItem className="flex items-center px-4 py-2 text-xs text-black font-normal cursor-pointer hover:bg-gray-50">
                Add note
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-1" />
              <DropdownMenuItem className="flex items-center px-4 py-2 text-xs text-black font-normal cursor-pointer hover:bg-gray-50">
                Export
              </DropdownMenuItem>
              <DropdownMenuItem
                className="flex items-center px-4 py-2 text-xs text-gray-400 font-normal cursor-not-allowed"
                disabled
              >
                Revert
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-1" />
              <DropdownMenuItem className="flex items-center justify-between px-4 py-2 text-xs text-black font-normal cursor-pointer hover:bg-gray-50">
                <span>Save</span>
                <span className="text-gray-400 text-xs ml-4">⌘S</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center px-4 py-2 text-xs text-black font-normal cursor-pointer hover:bg-gray-50">
                Save &amp; close
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center px-4 py-2 text-xs text-black font-normal cursor-pointer hover:bg-gray-50">
                Close unsaved
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-1" />
              <DropdownMenuItem
                className="flex items-center px-4 py-2 text-xs font-normal text-red-500 cursor-pointer hover:bg-red-50"
                onSelect={e => {
                  e.preventDefault();
                  // TODO: handle delete
                }}
              >
                Delete dial plan
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          {/* Other menu items */}
          <span className="text-white text-xs font-medium cursor-pointer hover:text-gray-300 px-1 py-0.5 rounded focus:outline-none" style={{ minWidth: 22 }}>Edit</span>
          <span className="text-white text-xs font-medium cursor-pointer hover:text-gray-300 px-1 py-0.5 rounded focus:outline-none" style={{ minWidth: 22 }}>View</span>
          <span className="text-white text-xs font-medium cursor-pointer hover:text-gray-300 px-1 py-0.5 rounded focus:outline-none" style={{ minWidth: 22 }}>Help</span>
        </nav>
      </div>
      {/* Center: Name and extension */}
      <div className="flex-1 flex items-center justify-center min-w-0 px-2">
        <div className="flex items-center gap-1 min-w-0 max-w-full">
          <span className="text-white text-xs font-semibold truncate max-w-[90px] sm:max-w-[120px] md:max-w-[160px]">{name}</span>
          <span className="text-gray-400 text-[10px] font-mono tracking-wide truncate max-w-[40px] sm:max-w-[60px]">{extension}</span>
          <ChevronDown className="w-3 h-3 text-gray-400" />
        </div>
        <button
          className={`ml-2 px-6 py-1.5 rounded-full font-semibold text-base transition-colors
            ${canSave && !saving
              ? "bg-[#3973e7] hover:bg-[#2456b3] text-white shadow"
              : "bg-[#3973e7] text-white opacity-60 cursor-not-allowed"
            }`}
          style={{
            minWidth: 64,
            fontSize: 17,
            letterSpacing: 0,
            boxShadow: canSave && !saving ? "0 2px 8px 0 rgba(60,60,60,0.10)" : undefined,
          }}
          disabled={!canSave || saving}
          onClick={onSave}
          type="button"
        >
          {saving ? "Saving..." : "Save"}
        </button>
      </div>
      {/* Right: Undo/redo, chart, time, close */}
      <div className="flex items-center gap-1 pr-2">
        <button className="p-1 rounded hover:bg-[#353a42]">
          <CornerUpLeft className="w-3.5 h-3.5 text-gray-400" />
        </button>
        <button className="p-1 rounded hover:bg-[#353a42]">
          <CornerUpRight className="w-3.5 h-3.5 text-gray-400" />
        </button>
        <div className="mx-1 border-l border-gray-700 h-4" />
        <button className="p-1 rounded hover:bg-[#353a42]">
          <BarChart2 className="w-3.5 h-3.5 text-gray-400" />
        </button>
        <button className="flex items-center gap-1 px-2 py-1 rounded hover:bg-[#353a42] ml-1">
          <span className="text-white text-[10px] font-medium">last 24 hours</span>
          <ChevronDown className="w-3 h-3 text-gray-400" />
        </button>
        <button
          className="ml-1 p-1 rounded hover:bg-[#353a42]"
          aria-label="Close"
          onClick={onClose}
        >
          <X className="w-5 h-5 text-white" />
        </button>
      </div>
    </header>
  );
}