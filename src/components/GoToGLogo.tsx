import React from "react";

export function GoToGLogo({ size = 26 }: { size?: number }) {
  // Centered, lighter, smaller G with yellow underline, underline moved down 9px, no border radius, above the G
  return (
    <div
      className="relative flex flex-col items-center justify-center"
      style={{ width: size, height: size + 17, minWidth: size }}
      aria-label="GoTo G logo"
    >
      <span
        className="select-none"
        style={{
          color: "#fff",
          fontSize: size,
          fontFamily: "Inter, Arial, sans-serif",
          fontWeight: 600,
          lineHeight: 1,
          zIndex: 1,
          letterSpacing: "-0.04em",
          display: "block",
          textAlign: "center",
        }}
      >
        G
      </span>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: size * 0.74 + 9,
          width: size * 0.85,
          height: size * 0.18,
          background: "#fff25c",
          borderRadius: 0,
          transform: "translateX(-50%) rotate(-8deg)",
          zIndex: 2,
        }}
      />
    </div>
  );
}