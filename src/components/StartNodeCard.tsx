import React from "react";

type StartNodeCardProps = {
  extension: string;
  number?: string | null;
  selected: boolean;
  onSelect: () => void;
  onDeselect: () => void;
  onStartConnect?: (fromPos: { x: number; y: number }) => void;
  isConnectingFrom?: boolean;
};

export function StartNodeCard({
  extension,
  number,
  selected,
  onSelect,
  onDeselect,
  onStartConnect,
  isConnectingFrom,
}: StartNodeCardProps) {
  const [hover, setHover] = React.useState(false);

  // Border color: green if selected, black if hover, gray otherwise
  let borderColor = "#e5e7eb";
  if (selected) borderColor = "#22c55e"; // Tailwind green-500
  else if (hover) borderColor = "#222";

  // Output circle color: green if selected, blue if connecting, else blue
  let outputBg = isConnectingFrom ? "#3b82f6" : "#3b82f6";
  let outputBorder = isConnectingFrom ? "#3b82f6" : "#3b82f6";

  // Output dot position (right edge, vertical center)
  const outputDotStyle: React.CSSProperties = {
    position: "absolute",
    top: "50%",
    right: -18,
    transform: "translateY(-50%)",
    width: 18,
    height: 18,
    zIndex: 20,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "crosshair",
  };

  return (
    <div
      className="absolute"
      style={{
        left: 10,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 10,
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
          minWidth: 180,
          maxWidth: 220,
          minHeight: 70,
          boxShadow: "0 2px 8px 0 rgba(60,60,60,0.10)",
          border: `2px solid ${borderColor}`,
          transition: "border-color 0.15s",
          cursor: "pointer",
        }}
      >
        {/* Output dot */}
        {onStartConnect && (
          <div style={outputDotStyle}>
            <span
              className="block rounded-full border-2"
              style={{
                width: 18,
                height: 18,
                background: outputBg,
                borderColor: outputBorder,
                boxShadow: isConnectingFrom ? "0 0 0 2px #3b82f6" : undefined,
                transition: "background 0.1s, border-color 0.1s",
              }}
              onMouseDown={e => {
                e.stopPropagation();
                const rect = (e.target as HTMLElement).getBoundingClientRect();
                // The output dot is at right edge, vertical center
                // Parent is at (left:10, top:50%), so add those offsets
                // We'll let the parent (editor) compute the absolute position
                if (onStartConnect) {
                  // We'll let the editor compute the position, so just call the handler
                  onStartConnect(undefined as any); // will be replaced in editor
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