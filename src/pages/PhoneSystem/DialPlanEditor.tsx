import React, { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Plus, Save, ArrowLeft, Trash2, Move, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DialPlanEditorTopBar } from "@/components/DialPlanEditorTopBar";
import { useAccount } from "@/context/AccountContext";
import { DialPlanNodeLibrarySidebar } from "@/components/DialPlanNodeLibrarySidebar";
import { DialPlanInspectorPanel } from "@/components/DialPlanInspectorPanel";
import { StartNodeCard } from "@/components/StartNodeCard";
import { SimpleDialNodeCard } from "@/components/SimpleDialNodeCard";

// ...[rest of the file unchanged above]...

// --- Zoom Control Component (smaller version) ---
function ZoomControl({ zoom, setZoom }: { zoom: number; setZoom: (z: number) => void }) {
  const min = 0.5, max = 2, step = 0.1;
  const percent = Math.round(zoom * 100);

  function handleMinus() {
    setZoom(z => Math.max(min, Math.round((z - step) * 10) / 10));
  }
  function handlePlus() {
    setZoom(z => Math.min(max, Math.round((z + step) * 10) / 10));
  }

  return (
    <div
      className="absolute"
      style={{
        right: 20,
        bottom: 20,
        zIndex: 100,
        pointerEvents: "auto",
      }}
    >
      <div
        className="flex items-center bg-white rounded-lg shadow border border-gray-200"
        style={{
          minWidth: 0,
          height: 36,
          boxShadow: "0 2px 8px 0 rgba(60,60,60,0.10)",
        }}
      >
        <button
          className="px-2 py-1 text-lg font-bold text-gray-800 hover:bg-gray-50 focus:outline-none border-r border-gray-200"
          onClick={handleMinus}
          aria-label="Zoom out"
          style={{
            lineHeight: 1,
            minWidth: 32,
            height: 34,
            fontSize: 18,
          }}
        >
          –
        </button>
        <div
          className="px-2 py-1 text-base font-semibold text-gray-900 select-none"
          style={{
            minWidth: 36,
            textAlign: "center",
            fontSize: 15,
            height: 34,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {percent}%
        </div>
        <button
          className="px-2 py-1 text-lg font-bold text-gray-800 hover:bg-gray-50 focus:outline-none border-l border-gray-200"
          onClick={handlePlus}
          aria-label="Zoom in"
          style={{
            lineHeight: 1,
            minWidth: 32,
            height: 34,
            fontSize: 18,
          }}
        >
          +
        </button>
      </div>
    </div>
  );
}

// ...[rest of the file unchanged below]...
// (The rest of the file remains as in the previous version, using this new ZoomControl.)

export default function DialPlanEditor() {
  // ...[rest of the component unchanged]...
  // (No changes needed here, as the ZoomControl is already used in the correct place.)
  // ...[rest of the file unchanged]...
}