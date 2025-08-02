import React, { useState } from "react";
import { X, CornerUpLeft, CornerUpRight, BarChart2, ChevronDown } from "lucide-react";
import { GoToLogo } from "@/components/GoToLogo";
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
};

export function DialPlanEditorTopBar({ name, extension, onClose }: Props) {
  const [fileOpen, setFileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#23272c] flex items-center h-12 border-b border-gray-700 select-none" style={{ minHeight: 48 }}>
      {/* Left: Logo and menu */}
      <div className="flex items-center h-full pl-4 pr-2 gap-2">
        <GoToLogo />
        <span className="ml-2 text-white text-lg font-semibold tracking-tight">Dial Plan</span>
        <nav className="flex items-center gap-6 ml-6">
          {/* File menu with dropdown */}
          <DropdownMenu open={fileOpen} onOpenChange={setFileOpen}>
            <DropdownMenuTrigger asChild>
              <button
                className="text-white text-base font-medium cursor-pointer hover:text-gray-300 px-1 py-0.5 rounded focus:outline-none relative"
                style={{ minWidth: 36 }}
                type="button"
                tabIndex={0}
              >
                File
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              sideOffset={6}
              className="min-w-[270px] rounded-2xl shadow-xl border border-gray-200 bg-white py-2 px-0"
              style={{ padding: 0 }}
            >
              <DropdownMenuItem className="flex items-center justify-between px-5 py-2 text-base text-black font-normal cursor-pointer hover:bg-gray-50">
                <span>Next dial plan</span>
                <span className="text-gray-400 text-sm ml-4">⌘→</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="flex items-center justify-between px-5 py-2 text-base text-gray-400 font-normal cursor-not-allowed"
                disabled
              >
                <span>Previous dial plan</span>
                <span className="text-gray-300 text-sm ml-4">⌘←</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuItem className="flex items-center px-5 py-2 text-base text-black font-normal cursor-pointer hover:bg-gray-50">
                Add note
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuItem className="flex items-center px-5 py-2 text-base text-black font-normal cursor-pointer hover:bg-gray-50">
                Export
              </DropdownMenuItem>
              <DropdownMenuItem
                className="flex items-center px-5 py-2 text-base text-gray-400 font-normal cursor-not-allowed"
                disabled
              >
                Revert
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuItem className="flex items-center justify-between px-5 py-2 text-base text-black font-normal cursor-pointer hover:bg-gray-50">
                <span>Save</span>
                <span className="text-gray-400 text-sm ml-4">⌘S</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center px-5 py-2 text-base text-black font-normal cursor-pointer hover:bg-gray-50">
                Save &amp; close
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center px-5 py-2 text-base text-black font-normal cursor-pointer hover:bg-gray-50">
                Close unsaved
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuItem
                className="flex items-center px-5 py-2 text-base font-normal text-red-500 cursor-pointer hover:bg-red-50"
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
          <span className="text-white text-base font-medium cursor-pointer hover:text-gray-300 px-1 py-0.5 rounded focus:outline-none" style={{ minWidth: 36 }}>Edit</span>
          <span className="text-white text-base font-medium cursor-pointer hover:text-gray-300 px-1 py-0.5 rounded focus:outline-none" style={{ minWidth: 36 }}>View</span>
          <span className="text-white text-base font-medium cursor-pointer hover:text-gray-300 px-1 py-0.5 rounded focus:outline-none" style={{ minWidth: 36 }}>Help</span>
        </nav>
      </div>
      {/* Center: Name and extension */}
      <div className="flex-1 flex items-center justify-center min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-white text-base font-semibold truncate max-w-[220px]">{name}</span>
          <span className="text-gray-400 text-base font-mono tracking-wide">{extension}</span>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
        <button
          className="ml-4 px-4 py-1.5 rounded-full bg-[#353a42] text-gray-400 text-base font-semibold cursor-not-allowed"
          disabled
          style={{ minWidth: 64 }}
        >
          Save
        </button>
      </div>
      {/* Right: Undo/redo, chart, time, close */}
      <div className="flex items-center gap-2 pr-4">
        <button className="p-1 rounded hover:bg-[#353a42]">
          <CornerUpLeft className="w-5 h-5 text-gray-400" />
        </button>
        <button className="p-1 rounded hover:bg-[#353a42]">
          <CornerUpRight className="w-5 h-5 text-gray-400" />
        </button>
        <div className="mx-2 border-l border-gray-700 h-6" />
        <button className="p-1 rounded hover:bg-[#353a42]">
          <BarChart2 className="w-5 h-5 text-gray-400" />
        </button>
        <button className="flex items-center gap-1 px-2 py-1 rounded hover:bg-[#353a42] ml-2">
          <span className="text-white text-base font-medium">last 24 hours</span>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </button>
        <button
          className="ml-2 p-1 rounded hover:bg-[#353a42]"
          aria-label="Close"
          onClick={onClose}
        >
          <X className="w-6 h-6 text-white" />
        </button>
      </div>
    </header>
  );
}