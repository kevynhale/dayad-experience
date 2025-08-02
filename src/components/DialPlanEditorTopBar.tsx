import React from "react";
import { X, CornerUpLeft, CornerUpRight, BarChart2, ChevronDown } from "lucide-react";
import { GoToLogo } from "@/components/GoToLogo";

type Props = {
  name: string;
  extension: string;
  onClose?: () => void;
};

export function DialPlanEditorTopBar({ name, extension, onClose }: Props) {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#23272c] flex items-center h-12 border-b border-gray-700 select-none" style={{ minHeight: 48 }}>
      {/* Left: Logo and menu */}
      <div className="flex items-center h-full pl-4 pr-2 gap-2">
        <GoToLogo />
        <span className="ml-2 text-white text-lg font-semibold tracking-tight">Dial Plan</span>
        <nav className="flex items-center gap-6 ml-6">
          {["File", "Edit", "View", "Help"].map((item) => (
            <span key={item} className="text-white text-base font-medium cursor-pointer hover:text-gray-300">{item}</span>
          ))}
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