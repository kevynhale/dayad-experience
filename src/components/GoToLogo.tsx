import React from "react";

export function GoToLogo() {
  return (
    <div className="flex flex-col items-start select-none" style={{ lineHeight: 1 }}>
      <div
        className="flex items-end font-extrabold text-[2rem] tracking-tight"
        style={{
          fontFamily: "'Inter', 'Segoe UI', 'Arial Rounded MT Bold', Arial, sans-serif",
          letterSpacing: "-0.04em",
        }}
      >
        <span className="text-black dark:text-white">G</span>
        <span className="text-black dark:text-white -ml-1">o</span>
        <span className="text-black dark:text-white -ml-1">T</span>
        <span className="text-black dark:text-white -ml-1">o</span>
      </div>
      <div
        className="rounded-full mt-[-0.2rem] ml-[1.45rem]"
        style={{
          width: "2.1rem",
          height: "0.42rem",
          background: "#FFD600",
          borderRadius: "0.25rem",
        }}
      />
    </div>
  );
}