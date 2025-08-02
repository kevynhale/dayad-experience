import React from "react";

type StartNodeCardProps = {
  extension: string;
  number?: string | null;
  selected: boolean;
  onSelect: () => void;
  onDeselect: () => void;
  onStartConnect?: (fromPos: { x: number; y: number }) => void;
  isConnectingFrom?: boolean;
  getOutputPosition?: () => { x: number; y: number };
};

const NODE_WIDTH = 180;
const NODE_HEIGHT = 70;
const CIRCLE_RADIUS = 12; // smaller circle
const CIRCLE_BORDER = 3;

// Position: 1/3 from the top
const CIRCLE_CENTER_Y = NODE_HEIGHT / 3;

export function StartNodeCard({
  extension,
  number,
  selected,
  onSelect,
  onDeselect,
  onStartConnect,
  isConnectingFrom,
  getOutputPosition,
}: StartNodeCardProps) {
  const [hover, setHover] = React.useState(false);

  // Border color: green if selected, black if hover, gray otherwise
  let borderColor = "#e5e7eb";
  if (selected) borderColor = "#22c55e"; // Tailwind green-500
  else if (hover) borderColor = "#222";

  // Output circle color: always blue
  let outputBg = "#4b5a66";
  let outputBorder = "#23272c";

  // The line should start at the center of the circle and end at the right edge of the card
  // The circle is half outside the card, so its center is at x = 0 (left edge)
  const lineStartX = 0;
  const lineStartY = CIRCLE_CENTER_Y;
  const lineEndX = NODE_WIDTH;
  const lineEndY = CIRCLE_CENTER_Y;

  return (
    <div
      className="absolute"
      style={{
        left: 10,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 10,
        width: NODE_WIDTH,
        height: NODE_HEIGHT,
        pointerEvents: "auto",
      }}
      tabIndex={0}
      onClick={e => {
        e.stopPropagation();
        if (!selected) onSelect();
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onBlur={onDeselect}
      role="button"
      aria-pressed={selected}
    >
      {/* Line under the circle */}
      <svg
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: NODE_WIDTH,
          height: NODE_HEIGHT,
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        <line
          x1={lineStartX}
          y1={lineStartY}
          x2={lineEndX}
          y2={lineEndY}
          stroke="#444e56"
          strokeWidth={3}
        />
      </svg>
      {/* Overlay circle on top of the line, half-overlapping the card edge */}
      <svg
        style={{
          position: "absolute",
          left: -CIRCLE_RADIUS,
          top: CIRCLE_CENTER_Y - CIRCLE_RADIUS,
          width: CIRCLE_RADIUS * 2,
          height: CIRCLE_RADIUS * 2,
          zIndex: 2,
          pointerEvents: "none",
        }}
      >
        <circle
          cx={CIRCLE_RADIUS}
          cy={CIRCLE_RADIUS}
          r={CIRCLE_RADIUS - CIRCLE_BORDER / 2}
          fill={outputBg}
          stroke={outputBorder}
          strokeWidth={CIRCLE_BORDER}
        />
      </svg>
      {/* Card content, flush with left edge */}
      <div
        className="relative bg-white rounded-lg shadow-md px-3 py-3"
        style={{
          minWidth: NODE_WIDTH,
          maxWidth: NODE_WIDTH,
          minHeight: NODE_HEIGHT,
          boxShadow: "0 2px 8px 0 rgba(60,60,60,0.10)",
          border: `2px solid ${borderColor}`,
          transition: "border-color 0.15s",
          cursor: "pointer",
          position: "absolute",
          left: 0,
          top: 0,
        }}
      >
        <div>
          <div className="font-bold" style={{ fontSize: 14, marginBottom: 4 }}>
            Start here
          </div>
          <div className="text-gray-700" style={{ fontSize: 11, marginBottom: 8 }}>
            Your dial plan starts here. Select the circle and drag the arrow to your next node to get started.
          </div>
          {number ? (
            <div className="text-sm text-gray-900" style={{ fontSize: 12 }}>
              <span className="font-bold">#{extension}</span>
              {" - "}
              <span className="text-gray-700">({number})</span>
            </div>
          ) : (
            <div className="text-sm text-gray-900" style={{ fontSize: 12 }}>
              <span className="font-bold">#{extension}</span>
              {" - "}
              <span className="text-gray-700">
                No phone number assigned to this extension. Assign a phone number or route to it from another dial plan.
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}