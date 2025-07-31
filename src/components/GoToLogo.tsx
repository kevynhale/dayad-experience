import React from "react";

export function GoToLogo() {
  return (
    <div className="flex flex-col items-start">
      <div className="flex items-center font-semibold text-2xl leading-none select-none" style={{ fontFamily: "sans-serif" }}>
        <span className="tracking-tight">G</span>
        <span className="tracking-tight">o</span>
        <span className="tracking-tight -ml-1">T</span>
        <span className="tracking-tight -ml-1">o</span>
      </div>
      <div
        style={{
          width: 44,
          height: 10,
          background: "#fff25c",
          borderRadius: 3,
          marginTop: 4,
          marginLeft: 4,
          transform: "rotate(-4deg)",
        }}
      />
    </div>
  );
}