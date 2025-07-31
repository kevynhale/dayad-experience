import React from "react";

export function GoToLogo() {
  return (
    <div className="flex flex-col items-start select-none" style={{ lineHeight: 1 }}>
      <div
        className="flex items-end font-extrabold text-[2rem] tracking-tight"
        style={{
          fontFamily: "'Inter', 'Segoe UI', 'Arial', sans-serif",
          letterSpacing: "-0.04em",
        }}
      >
        <span className="text-black dark:text-white">G</span>
        <span className="text-black dark:text-white -ml-1">o</span>
        <span className="text-black dark:text-white -ml-1">T</span>
        <span className="text-black dark:text-white -ml-1">o</span>
      </div>
      <div
        className="rounded-full"
        style={{
          background: "#FFD600",
          height: 8,
          width: 38,
          marginLeft: 22,
          marginTop: 2,
        }}
      />
    </div>
  );
}