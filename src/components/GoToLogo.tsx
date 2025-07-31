import React from "react";

export function GoToLogo() {
  return (
    <div className="flex flex-col items-start">
      <div className="flex items-center font-semibold text-2xl leading-none select-none">
        <span className="tracking-tight" style={{ fontFamily: "sans-serif" }}>
          G
        </span>
        <span className="tracking-tight ml-2" style={{ fontFamily: "sans-serif" }}>
          o
        </span>
        <span className="tracking-tight -ml-1" style={{ fontFamily: "sans-serif" }}>
          T
        </span>
        <span className="tracking-tight -ml-1" style={{ fontFamily: "sans-serif" }}>
          o
        </span>
      </div>
      <div className="w-10 h-1 bg-yellow-400 rounded-sm mt-1 ml-1" />
    </div>
  );
}