import React from "react";

export function GoToGLogo({ size = 32 }: { size?: number }) {
  // The logo is a white "G" with a yellow underline, slanted.
  // The underline is a rectangle, rotated -8deg, width just under the G.
  return (
    <div
      className="relative flex flex-col items-start"
      style={{ width: size, height: size + 10, minWidth: size }}
      aria-label="GoTo G logo"
    >
      <span
        className="font-bold select-none"
        style={{
          color: "#fff",
          fontSize: size,
          fontFamily: "Inter, Arial, sans-serif",
          lineHeight: 1,
          zIndex: 1,
          letterSpacing: "-0.04em",
        }}
      >
        G
      </span>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: size * 0.72,
          width: size * 0.95,
          height: size * 0.22,
          background: "#fff25c",
          borderRadius: 2,
          transform: "rotate(-8deg)",
          zIndex: 0,
        }}
      />
    </div>
  );
}