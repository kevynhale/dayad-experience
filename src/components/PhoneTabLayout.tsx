import React from "react";

type PhoneTabLayoutProps = {
  leftNav: React.ReactNode;
  middle: React.ReactNode;
  rightPanel: React.ReactNode;
};

export function PhoneTabLayout({ leftNav, middle, rightPanel }: PhoneTabLayoutProps) {
  return (
    <div className="flex h-full min-h-0 w-full bg-white">
      {/* Left nav */}
      <div className="flex flex-col border-r border-gray-200 bg-[#f7f7f7] min-w-[240px] max-w-[320px] w-[280px]">
        {leftNav}
      </div>
      {/* Middle content */}
      <div className="flex-1 min-w-0 border-r border-gray-200 bg-white flex flex-col h-full min-h-0">
        {middle}
      </div>
      {/* Right panel */}
      <div className="w-[340px] min-w-[320px] max-w-[400px] bg-white">
        {rightPanel}
      </div>
    </div>
  );
}