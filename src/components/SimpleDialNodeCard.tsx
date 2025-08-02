import React from "react";

// Props: selected, onSelect, onDeselect, etc. (for future use)
type SimpleDialNodeCardProps = {
  selected?: boolean;
  onSelect?: () => void;
  onDeselect?: () => void;
};

export function SimpleDialNodeCard(props: SimpleDialNodeCardProps) {
  // For now, static UI
  return (
    <div
      className="relative bg-white rounded-xl shadow-md border border-gray-200"
      style={{
        minWidth: 280,
        maxWidth: 340,
        minHeight: 120,
        paddingBottom: 12,
        paddingTop: 0,
        paddingLeft: 0,
        paddingRight: 0,
      }}
    >
      {/* Header */}
      <div
        className="rounded-t-xl px-4 py-2"
        style={{
          background: "#a05a2c",
        }}
      >
        <span className="text-white font-semibold text-lg">Simple dial</span>
        <span className="absolute right-4 top-2 text-white opacity-60" style={{ fontSize: 18, fontWeight: 700, letterSpacing: 2 }}>⋯</span>
      </div>
      {/* Body */}
      <div className="px-4 pt-4 pb-2">
        {/* Dropdown */}
        <div className="mb-3">
          <div className="relative">
            <select
              className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-base text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-200 appearance-none"
              disabled
              defaultValue=""
              style={{ fontSize: 16 }}
            >
              <option value="">Choose direct exten...</option>
            </select>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                <path d="M6 9l6 6 6-6" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </div>
        </div>
        {/* Timeout row */}
        <div className="flex items-center mb-2">
          <span className="text-base text-black font-medium mr-3" style={{ minWidth: 60 }}>Timeout</span>
          <input
            type="number"
            className="w-16 rounded border border-gray-300 px-2 py-1 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-200"
            value={20}
            disabled
            style={{ fontSize: 16, textAlign: "center" }}
          />
          <span className="ml-2 text-base text-gray-400 font-medium">sec</span>
        </div>
      </div>
      {/* Output circle and label */}
      <div
        className="absolute flex items-center"
        style={{
          right: -18,
          top: "60%",
          transform: "translateY(-50%)",
        }}
      >
        <span className="text-black text-lg font-medium mr-2">Next node</span>
        <span
          className="block rounded-full border-2 border-gray-400 bg-white"
          style={{
            width: 18,
            height: 18,
            display: "inline-block",
          }}
        />
      </div>
    </div>
  );
}