import React from "react";

export function GoToLogo() {
  return (
    <div className="relative flex items-center" style={{ height: 38 }}>
      {/* Yellow underline, behind text */}
      <div
        className="absolute left-0"
        style={{
          width: 78,
          height: 16,
          background: "#ffe44d",
          transform: "skew(-8deg) rotate(-3deg)",
          bottom: 0,
          zIndex: 0,
        }}
      />
      {/* GoTo text */}
      <span
        className="relative font-black text-3xl tracking-tight"
        style={{
          fontFamily: "'Inter', 'Arial', 'Helvetica Neue', Arial, sans-serif",
          color: "#111",
          letterSpacing: "-0.02em",
          zIndex: 1,
        }}
      >
        GoTo
      </span>
    </div>
  );
}