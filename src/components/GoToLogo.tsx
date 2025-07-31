import React, { useRef, useLayoutEffect, useState } from "react";

export function GoToLogo() {
  const textRef = useRef<HTMLDivElement>(null);
  const [underlineWidth, setUnderlineWidth] = useState(60);

  // Dynamically set underline width to match text width
  useLayoutEffect(() => {
    if (textRef.current) {
      setUnderlineWidth(textRef.current.offsetWidth + 8); // a bit longer than text
    }
  }, []);

  return (
    <div className="flex flex-col items-start relative" style={{ height: 38 }}>
      <div
        ref={textRef}
        className="flex items-center font-semibold text-2xl leading-none select-none"
        style={{ fontFamily: "sans-serif", zIndex: 1 }}
      >
        <span className="tracking-tight">G</span>
        <span className="tracking-tight">o</span>
        <span className="tracking-tight -ml-1">T</span>
        <span className="tracking-tight -ml-1">o</span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 23, // moved down by 3px
          width: underlineWidth - 5, // shortened by 5px
          height: 5,
          background: "#fff25c",
          borderRadius: 2,
          transform: "rotate(-4deg)",
          zIndex: 0,
        }}
      />
    </div>
  );
}