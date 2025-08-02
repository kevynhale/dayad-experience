import React, { useState } from "react";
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
  // Drag-and-drop: set node type on drag start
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
          width: 56,
          minWidth: 56,
          borderTopLeftRadius: 0,
          borderBottomLeftRadius: 0,
          borderTopRightRadius: 0,
          borderBottomRightRadius: 18,
        }}
      >
        <button
          className="mt-4 mb-2"
          style={{ outline: "none", border: "none", background: "none", cursor: "pointer" }}
          aria-label="Expand node library"
          onClick={() => setExpanded(true)}
        >
          <ChevronsRight className="w-7 h-7 text-black" />
        </button>
        <div className="flex-1 flex items-center justify-center">
          <span
            className="font-bold text-black text-2xl"
            style={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
              letterSpacing: "0.01em",
              userSelect: "none",
            }}
          >
            Node Library
          </span>
        </div>
        <div style={{ height: 24 }} />
      </div>
    );
  }

  // Expanded sidebar
  return (
    <div
      className="h-full bg-white border-r border-gray-200 flex flex-col"
      style={{
        width: 340,
        minWidth: 340,
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
        borderTopRightRadius: 0,
        borderBottomRightRadius: 18,
        boxShadow: "0 2px 16px 0 rgba(60,60,60,0.08)",
        zIndex: 10,
      }}
    >
      <div className="flex items-center justify-between px-5 pt-5 pb-2">
        <span className="text-2xl font-bold text-black">Node Library</span>
        <button
          className="p-1 rounded hover:bg-gray-100"
          aria-label="Collapse node library"
          onClick={() => setExpanded(false)}
          style={{ outline: "none", border: "none", background: "none", cursor: "pointer" }}
        >
          <ChevronsLeft className="w-6 h-6 text-black" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto px-5 pb-6">
        {NODE_GROUPS.map((group) => (
          <div key={group.label} className="mb-6">
            <div className="text-base font-semibold text-black mb-2">{group.label}</div>
            <div className="flex flex-wrap gap-3">
              {group.nodes.map((node) => (
                <button
                  key={node.label}
                  draggable={!node.locked}
                  onDragStart={handleDragStart(node.label)}
                  className="flex items-center justify-center font-medium rounded-lg px-4 py-3 text-base shadow-sm"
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
                    <Lock className="w-4 h-4 ml-2 text-white" />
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