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

  // Node dimensions (should match the dial plan editor)
  const NODE_WIDTH = 180;
  const NODE_HEIGHT = 70;

  // Output circle: 14x14px, half on/half off, at 1/3 from top
  const CIRCLE_SIZE = 14;
  const CIRCLE_BORDER = 3;
  const outputDotStyle: React.CSSProperties = {
    position: "absolute",
    top: NODE_HEIGHT / 3 - CIRCLE_SIZE / 2,
    right: -CIRCLE_SIZE / 2,
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    zIndex: 20,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: onStartConnect ? "crosshair" : "default",
    background: "transparent",
  };

  // Border color/thickness logic
  let borderColor = "#222";
  let borderWidth = CIRCLE_BORDER;
  let bgColor = "#fff";
  let circleBorderColor = "#888";
  if (selected) {
    borderColor = "#22c55e";
    circleBorderColor = "#22c55e";
  } else if (isConnectingFrom) {
    borderColor = "#3b82f6";
    borderWidth = 3;
    bgColor = "#3b82f6";
    circleBorderColor = "#3b82f6";
  }

  return (
    <div
      className="absolute"
      style={{
        left: 10,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 10,
        width: NODE_WIDTH,
        minWidth: NODE_WIDTH,
        height: NODE_HEIGHT,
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
      <div
        className="relative bg-white rounded-lg shadow-md px-3 py-3"
        style={{
          width: NODE_WIDTH,
          boxShadow: "0 2px 8px 0 rgba(60,60,60,0.10)",
          border: `2px solid ${selected ? "#22c55e" : hover ? "#222" : "#e5e7eb"}`,
          transition: "border-color 0.15s",
          cursor: "pointer",
        }}
      >
        {/* Output dot */}
        {onStartConnect && (
          <div style={outputDotStyle}>
            <span
              className="block rounded-full"
              style={{
                width: CIRCLE_SIZE,
                height: CIRCLE_SIZE,
                background: bgColor,
                border: `${borderWidth}px solid ${circleBorderColor}`,
                boxSizing: "border-box",
                transition: "background 0.1s, border-color 0.1s",
                cursor: "crosshair",
              }}
              onMouseDown={e => {
                e.stopPropagation();
                if (onStartConnect && getOutputPosition) {
                  onStartConnect(getOutputPosition());
                }
              }}
            />
          </div>
        )}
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