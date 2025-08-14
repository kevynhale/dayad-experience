import React from "react";

type PhoneStandardLayoutProps = {
  left: React.ReactNode;
  middle: React.ReactNode;
  right?: React.ReactNode;
};

export function PhoneStandardLayout({ left, middle, right }: PhoneStandardLayoutProps) {
  return (
    <div className="flex h-full w-full min-h-0 min-w-0 bg-white">
      {/* Left: List */}
      <div className="w-[360px] min-w-[320px] max-w-[400px] border-r border-gray-200 bg-white flex flex-col">
        {left}
      </div>
      {/* Middle: Main content */}
      <div className="flex-1 min-w-0 flex flex-col bg-white">
        {middle}
      </div>
      {/* Right: Details */}
      <div className="w-[340px] min-w-[280px] max-w-[400px] border-l border-gray-200 bg-white flex flex-col">
        {right}
      </div>
    </div>
  );
}