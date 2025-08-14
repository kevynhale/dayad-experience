import React from "react";

type PhoneStandardLayoutProps = {
  middle: React.ReactNode;
  right?: React.ReactNode;
};

const TOPBAR_HEIGHT = 46; // px, matches TopBar h-12

export function PhoneStandardLayout({ middle, right }: PhoneStandardLayoutProps) {
  return (
    <div className="flex h-full w-full min-h-0 min-w-0 bg-white">
      {/* Middle: Main content */}
      <div
        className="flex-1 min-w-0 flex flex-col bg-white"
        style={{
          maxHeight: `calc(100vh - ${TOPBAR_HEIGHT}px)`,
          height: `calc(100vh - ${TOPBAR_HEIGHT}px)`,
          overflow: "hidden",
        }}
      >
        <div
          className="flex-1 min-h-0"
          style={{
            height: "100%",
            maxHeight: "100%",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {middle}
        </div>
      </div>
      {/* Right: Details */}
      <div
        className="w-[340px] min-w-[280px] max-w-[400px] border-l border-gray-200 bg-white flex flex-col"
        style={{
          position: "sticky",
          top: TOPBAR_HEIGHT,
          height: `calc(100vh - ${TOPBAR_HEIGHT}px)`,
          maxHeight: `calc(100vh - ${TOPBAR_HEIGHT}px)`,
          overflowY: "auto",
        }}
      >
        {right}
      </div>
    </div>
  );
}