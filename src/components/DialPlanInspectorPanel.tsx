import React from "react";
import { ChevronsLeft, ChevronsRight } from "lucide-react";

type Props = {
  expanded: boolean;
  setExpanded: (v: boolean) => void;
};

export function DialPlanInspectorPanel({ expanded, setExpanded }: Props) {
  if (!expanded) {
    return (
      <div
        className="h-full bg-white border-l border-gray-200 flex flex-col items-center justify-between"
        style={{
          width: 44,
          minWidth: 44,
          borderTopRightRadius: 0,
          borderBottomRightRadius: 18,
          borderTopLeftRadius: 0,
          borderBottomLeftRadius: 0,
        }}
      >
        <button
          className="mt-2 mb-1"
          style={{ outline: "none", border: "none", background: "none", cursor: "pointer" }}
          aria-label="Expand inspector"
          onClick={() => setExpanded(true)}
        >
          <ChevronsLeft className="w-5 h-5 text-black" />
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
            Inspector
          </span>
        </div>
        <div style={{ height: 16 }} />
      </div>
    );
  }

  return (
    <div
      className="h-full bg-white border-l border-gray-200 flex flex-col"
      style={{
        width: 260,
        minWidth: 260,
        borderTopRightRadius: 0,
        borderBottomRightRadius: 18,
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
        boxShadow: "0 2px 16px 0 rgba(60,60,60,0.08)",
        zIndex: 10,
      }}
    >
      <div className="flex items-center justify-between px-4 pt-3 pb-1">
        <span className="text-lg font-bold text-black">Inspector</span>
        <button
          className="p-1 rounded hover:bg-gray-100"
          aria-label="Collapse inspector"
          onClick={() => setExpanded(false)}
          style={{ outline: "none", border: "none", background: "none", cursor: "pointer" }}
        >
          <ChevronsRight className="w-5 h-5 text-black" />
        </button>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <span className="text-base text-black text-center font-normal" style={{ lineHeight: 1.4 }}>
          Select one node to show a description.
        </span>
      </div>
    </div>
  );
}