import React from "react";
import { ChevronsLeft, ChevronsRight, Lock } from "lucide-react";

const NODE_GROUPS = [
  {
    label: "Standard nodes",
    nodes: [
      { label: "Simple dial", color: "#a05a2c" },
      { label: "Direct ext. & voicemail", color: "#5e9c5c" },
      { label: "External number", color: "#c96d63" },
      { label: "Leave voicemail", color: "#6b9ca7" },
      { label: "Receive fax", color: "#e07b3c" },
    ],
  },
  {
    label: "Utility nodes",
    nodes: [
      { label: "Schedule", color: "#4b3fae" },
      { label: "Play sound clip", color: "#4b6bae" },
      { label: "Modify caller ID", color: "#7a4b1e" },
      { label: "Set language", color: "#2d4b9c" },
      { label: "Password", color: "#6b3fae" },
      { label: "Require user group", color: "#e07b9c" },
      { label: "Wait", color: "#7a838a" },
      { label: "Jump to dial plan", color: "#5c9cde" },
      { label: "Hang up", color: "#444" },
      { label: "Detect fax", color: "#a05aae" },
      { label: "Stop detect fax", color: "#e07b3c" },
    ],
  },
  {
    label: "Application nodes",
    nodes: [
      { label: "Auto attendant", color: "#7e9c5c" },
      { label: "Queue", color: "#bfcf6b" },
      { label: "Conference room", color: "#7a4b1e" },
      { label: "Directory", color: "#7a5c4b" },
      { label: "Check voicemail", color: "#5e9c5c" },
      { label: "HTTP notify", color: "#e07b3c" },
      { label: "Remote call control", color: "#6b3fae" },
      { label: "Caller info", color: "#5c9cde" },
      { label: "Send SMS", color: "#5e9c5c" },
      { label: "AI receptionist", color: "#233c8c", locked: true },
    ],
  },
];

export function DialPlanNodeLibrarySidebar({
  expanded,
  setExpanded,
}: {
  expanded: boolean;
  setExpanded: (v: boolean) => void;
}) {
  function handleDragStart(label: string) {
    return (e: React.DragEvent) => {
      e.dataTransfer.setData("application/node-type", label);
    };
  }

  // Collapsed sidebar
  if (!expanded) {
    return (
      <div
        className="h-full bg-white border-r border-gray-200 flex flex-col items-center justify-between"
        style={{
          width: 44,
          minWidth: 44,
          borderTopLeftRadius: 0,
          borderBottomLeftRadius: 0,
          borderTopRightRadius: 0,
          borderBottomRightRadius: 18,
        }}
      >
        <button
          className="mt-2 mb-1"
          style={{ outline: "none", border: "none", background: "none", cursor: "pointer" }}
          aria-label="Expand node library"
          onClick={() => setExpanded(true)}
        >
          <ChevronsRight className="w-5 h-5 text-black" />
        </button>
        <div className="flex-1 flex items-center justify-center">
          <span
            className="font-bold text-black"
            style={{
              fontSize: 15,
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              letterSpacing: "0.01em",
              userSelect: "none",
            }}
          >
            Node Library
          </span>
        </div>
        <div style={{ height: 16 }} />
      </div>
    );
  }

  return (
    <div
      className="h-full bg-white border-r border-gray-200 flex flex-col"
      style={{
        width: 260,
        minWidth: 260,
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
        borderTopRightRadius: 0,
        borderBottomRightRadius: 18,
        boxShadow: "0 2px 16px 0 rgba(60,60,60,0.08)",
        zIndex: 10,
      }}
    >
      <div className="flex items-center justify-between px-4 pt-3 pb-1">
        <span className="text-lg font-bold text-black">Node Library</span>
        <button
          className="p-1 rounded hover:bg-gray-100"
          aria-label="Collapse node library"
          onClick={() => setExpanded(false)}
          style={{ outline: "none", border: "none", background: "none", cursor: "pointer" }}
        >
          <ChevronsLeft className="w-5 h-5 text-black" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {/* Standard nodes as grid blocks */}
        <div className="mb-6">
          <div className="text-base font-bold text-black mb-3">Standard nodes</div>
          <div className="grid grid-cols-3 gap-3">
            {NODE_GROUPS[0].nodes.map((node) => (
              <button
                key={node.label}
                draggable
                onDragStart={handleDragStart(node.label)}
                className="flex items-center justify-center font-semibold rounded-lg text-white text-base text-center shadow-sm"
                style={{
                  background: node.color,
                  minHeight: 60,
                  minWidth: 0,
                  padding: "0 0.5rem",
                  cursor: "grab",
                  userSelect: "none",
                  boxShadow: "0 1px 4px 0 rgba(60,60,60,0.08)",
                  letterSpacing: 0,
                  lineHeight: 1.2,
                  border: "none",
                }}
                tabIndex={0}
                aria-label={node.label}
              >
                <span style={{ whiteSpace: "pre-line" }}>{node.label}</span>
              </button>
            ))}
          </div>
        </div>
        {/* Other node groups (unchanged) */}
        {NODE_GROUPS.slice(1).map((group) => (
          <div key={group.label} className="mb-4">
            <div className="text-xs font-semibold text-black mb-1">{group.label}</div>
            <div className="flex flex-wrap gap-2">
              {group.nodes.map((node) => (
                <button
                  key={node.label}
                  draggable={!node.locked}
                  onDragStart={handleDragStart(node.label)}
                  className="flex items-center justify-center font-medium rounded-lg px-3 py-2 text-xs shadow-sm"
                  style={{
                    background: node.color,
                    color: "#fff",
                    opacity: node.locked ? 0.7 : 1,
                    cursor: node.locked ? "not-allowed" : "grab",
                    minWidth: 0,
                    minHeight: 0,
                    position: "relative",
                  }}
                  disabled={!!node.locked}
                  tabIndex={node.locked ? -1 : 0}
                  aria-label={node.label}
                >
                  {node.label}
                  {node.locked && (
                    <Lock className="w-3 h-3 ml-1 text-white" />
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}