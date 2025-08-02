import React from "react";

// Props: selected, onSelect, onDeselect, etc. (for future use)
type SimpleDialNodeCardProps = {
  selected?: boolean;
  onSelect?: () => void;
  onDeselect?: () => void;
};

export function SimpleDialNodeCard(props: SimpleDialNodeCardProps) {
  // For now, static UI
  // Node size: width 240px, minHeight 100px, compact font
  // Output circle: 16px, right: -12px, vertically aligned with "Next node"
  // Header: 32px tall, font 16px, bold, white on brown
  // Dropdown and timeout: on same row, font 14px
  // "Next node": font 15px, right-aligned, margin-top 8px

  return (
    <div
      className="relative bg-white rounded-xl shadow-md border border-gray-200"
      style={{
        minWidth: 240,
        maxWidth: 240,
        minHeight: 100,
        paddingBottom: 10,
        paddingTop: 0,
        paddingLeft: 0,
        paddingRight: 0,
        fontSize: 14,
      }}
    >
      {/* Header */}
      <div
        className="rounded-t-xl px-3 py-2"
        style={{
          background: "#a05a2c",
          minHeight: 32,
          display: "flex",
          alignItems: "center",
        }}
      >
        <span className="text-white font-semibold" style={{ fontSize: 16 }}>Simple dial</span>
        <span className="ml-auto text-white opacity-60" style={{ fontSize: 16, fontWeight: 700, letterSpacing: 2 }}>⋯</span>
      </div>
      {/* Body */}
      <div className="px-3 pt-3 pb-2">
        {/* Extension select and timeout row */}
        <div className="flex items-center gap-2 mb-2">
          <div className="flex-1">
            <div className="relative">
              <select
                className="w-full rounded border border-gray-300 bg-white px-2 py-1 text-[13px] text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-200 appearance-none"
                disabled
                defaultValue=""
                style={{ fontSize: 13, height: 32, minWidth: 0 }}
              >
                <option value="">Choose direct exten...</option>
              </select>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                  <path d="M6 9l6 6 6-6" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </div>
          </div>
          {/* Timeout */}
          <div className="flex items-center ml-2 whitespace-nowrap">
            <span className="mr-1" style={{ fontSize: 13 }}>Timeout</span>
            <input
              type="number"
              className="w-12 rounded border border-gray-300 px-1 py-1 text-[13px] text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-200 text-center"
              value={20}
              disabled
              style={{ fontSize: 13, height: 28 }}
            />
            <span className="ml-1 text-gray-500" style={{ fontSize: 13 }}>sec</span>
          </div>
        </div>
        {/* Next node label and output circle */}
        <div className="flex items-center justify-end mt-2" style={{ minHeight: 24, position: "relative" }}>
          <span className="text-black" style={{ fontSize: 15, fontWeight: 400, marginRight: 18 }}>Next node</span>
          {/* Output circle */}
          <span
            className="block rounded-full border-2 border-gray-400 bg-white"
            style={{
              width: 16,
              height: 16,
              position: "absolute",
              right: -12,
              top: "50%",
              transform: "translateY(-50%)",
              display: "inline-block",
            }}
          />
        </div>
      </div>
    </div>
  );
}