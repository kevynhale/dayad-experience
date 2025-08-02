import React, { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Plus, Save, ArrowLeft, Trash2, Move, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DialPlanEditorTopBar } from "@/components/DialPlanEditorTopBar";
import { useAccount } from "@/context/AccountContext";

// Mock node types
const NODE_TYPES = [
  { type: "Start", color: "#60a5fa" },
  { type: "Menu", color: "#fbbf24" },
  { type: "PlayMessage", color: "#34d399" },
  { type: "Voicemail", color: "#f87171" },
  { type: "Transfer", color: "#818cf8" },
];

// Mock dial plan config (in a real app, fetch from backend)
function getMockConfig(extension: string) {
  return {
    nodes: [
      { id: "1", type: "Start", x: 120, y: 120 },
      { id: "2", type: "Menu", x: 320, y: 120 },
      { id: "3", type: "PlayMessage", x: 320, y: 260 },
    ],
    edges: [
      { from: "1", to: "2" },
      { from: "2", to: "3" },
    ],
  };
}

function NodePalette({ onDragStart }: { onDragStart: (type: string) => void }) {
  return (
    <div className="flex flex-col gap-3 p-4">
      <div className="font-bold text-lg mb-2">Nodes</div>
      {NODE_TYPES.map((node) => (
        <div
          key={node.type}
          draggable
          onDragStart={e => {
            e.dataTransfer.setData("application/node-type", node.type);
            onDragStart(node.type);
          }}
          className="flex items-center gap-2 px-3 py-2 rounded cursor-grab bg-white border border-gray-200 shadow-sm hover:bg-gray-50"
          style={{ borderLeft: `6px solid ${node.color}` }}
        >
          <span
            className="w-3 h-3 rounded-full"
            style={{ background: node.color }}
          />
          <span className="font-medium">{node.type}</span>
        </div>
      ))}
    </div>
  );
}

function CanvasNode({
  node,
  selected,
  onSelect,
  onDrag,
}: {
  node: any;
  selected: boolean;
  onSelect: () => void;
  onDrag: (dx: number, dy: number) => void;
}) {
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef<{ x: number; y: number } | null>(null);

  function handleMouseDown(e: React.MouseEvent) {
    setDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    e.stopPropagation();
  }
  function handleMouseMove(e: MouseEvent) {
    if (!dragStart.current) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    onDrag(dx, dy);
    dragStart.current = { x: e.clientX, y: e.clientY };
  }
  function handleMouseUp() {
    setDragging(false);
    dragStart.current = null;
    window.removeEventListener("mousemove", handleMouseMove);
    window.removeEventListener("mouseup", handleMouseUp);
  }

  const nodeType = NODE_TYPES.find(n => n.type === node.type);
  return (
    <div
      className={`absolute flex flex-col items-center shadow-md cursor-pointer select-none transition border-2 ${selected ? "border-blue-600" : "border-transparent"}`}
      style={{
        left: node.x,
        top: node.y,
        minWidth: 120,
        minHeight: 56,
        zIndex: selected ? 10 : 1,
        background: "#fff",
        borderRadius: 12,
        boxShadow: "0 2px 8px 0 rgba(60,60,60,0.10)",
        userSelect: "none",
      }}
      onMouseDown={handleMouseDown}
      onClick={e => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <div className="flex items-center gap-2 px-4 py-3 w-full">
        <span
          className="w-3 h-3 rounded-full"
          style={{ background: nodeType?.color || "#ddd" }}
        />
        <span className="font-semibold text-base">{node.type}</span>
        <Move className="w-4 h-4 ml-auto text-gray-400" />
      </div>
    </div>
  );
}

function CanvasEdge({ from, to, nodes }: { from: string; to: string; nodes: any[] }) {
  // Find node centers
  const n1 = nodes.find(n => n.id === from);
  const n2 = nodes.find(n => n.id === to);
  if (!n1 || !n2) return null;
  const x1 = n1.x + 60, y1 = n1.y + 28;
  const x2 = n2.x + 60, y2 = n2.y + 28;
  // Draw a simple straight line with an arrow
  return (
    <svg className="absolute pointer-events-none" style={{ left: 0, top: 0, width: "100%", height: "100%", zIndex: 0 }}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#888" strokeWidth={2} markerEnd="url(#arrowhead)" />
      <defs>
        <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto" markerUnits="strokeWidth">
          <polygon points="0 0, 8 4, 0 8" fill="#888" />
        </marker>
      </defs>
    </svg>
  );
}

// Normalize: trim, to string, remove whitespace
function normalizeExt(ext: string | number | undefined | null) {
  return String(ext || "").replace(/\s+/g, "");
}

export default function DialPlanEditor() {
  const { extension } = useParams<{ extension: string }>();
  const navigate = useNavigate();
  const { data } = useAccount();

  // Normalize extension param
  const extStr = normalizeExt(extension);

  // Try to find the dial plan by normalized extension, fallback to loose match
  let dialPlan = data.dialPlans.find(
    (p) => normalizeExt(p.extension) === extStr
  );
  // If not found, try matching with leading zeros removed
  if (!dialPlan) {
    const extNoLeadingZeros = extStr.replace(/^0+/, "");
    dialPlan = data.dialPlans.find(
      (p) =>
        normalizeExt(p.extension) === extNoLeadingZeros ||
        normalizeExt(p.extension).replace(/^0+/, "") === extNoLeadingZeros
    );
  }

  // Fallbacks if not found
  const planName = dialPlan ? dialPlan.name : "";
  const planExt = dialPlan ? dialPlan.extension : extension || "";

  const [config, setConfig] = useState(() => getMockConfig(extStr));
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Drag-and-drop for new nodes
  function handleDrop(e: React.DragEvent) {
    const type = e.dataTransfer.getData("application/node-type");
    if (!type) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    const x = e.clientX - (rect?.left || 0) - 60;
    const y = e.clientY - (rect?.top || 0) - 28;
    const id = (Math.random() * 1000000).toFixed(0);
    setConfig(cfg => ({
      ...cfg,
      nodes: [...cfg.nodes, { id, type, x, y }],
    }));
  }

  function handleNodeDrag(id: string, dx: number, dy: number) {
    setConfig(cfg => ({
      ...cfg,
      nodes: cfg.nodes.map(n =>
        n.id === id ? { ...n, x: n.x + dx, y: n.y + dy } : n
      ),
    }));
  }

  function handleDeleteNode(id: string) {
    setConfig(cfg => ({
      ...cfg,
      nodes: cfg.nodes.filter(n => n.id !== id),
      edges: cfg.edges.filter(e => e.from !== id && e.to !== id),
    }));
    setSelectedNode(null);
  }

  // Find selected node
  const node = config.nodes.find(n => n.id === selectedNode);

  // Handle close (navigate back)
  function handleClose() {
    navigate("/phone-system/dial-plans");
  }

  return (
    <div className="flex flex-col h-screen w-screen bg-gray-100">
      <DialPlanEditorTopBar name={planName || "(Dial plan not found)"} extension={planExt} onClose={handleClose} />
      {!dialPlan && (
        <div className="p-6 text-red-600 bg-red-50 border-b border-red-200">
          <div>
            <strong>Dial plan not found.</strong>
          </div>
          <div>
            Searched for extension: <code>{String(extension)}</code> (normalized: <code>{extStr}</code>)
          </div>
          <div>
            Available extensions:{" "}
            <code>
              {data.dialPlans.map((p) => p.extension).join(", ")}
            </code>
          </div>
        </div>
      )}
      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
          <div className="flex items-center gap-2 px-4 py-4 border-b border-gray-200">
            <button
              onClick={() => navigate("/phone-system/dial-plans")}
              className="text-blue-700 hover:underline flex items-center gap-1"
              type="button"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          </div>
          <NodePalette onDragStart={() => {}} />
          <div className="flex-1" />
          <div className="p-4 border-t border-gray-200">
            <Button className="w-full bg-black text-white hover:bg-gray-900">
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
          </div>
        </aside>
        {/* Main canvas area */}
        <main className="flex-1 relative overflow-auto" style={{ minWidth: 0 }}>
          <div
            ref={canvasRef}
            className="relative w-full h-full"
            style={{ minHeight: 600, cursor: "grab" }}
            onDrop={handleDrop}
            onDragOver={e => e.preventDefault()}
            onClick={() => setSelectedNode(null)}
          >
            {/* Edges */}
            {config.edges.map((edge, i) => (
              <CanvasEdge key={edge.from + "-" + edge.to + "-" + i} from={edge.from} to={edge.to} nodes={config.nodes} />
            ))}
            {/* Nodes */}
            {config.nodes.map(n => (
              <CanvasNode
                key={n.id}
                node={n}
                selected={selectedNode === n.id}
                onSelect={() => setSelectedNode(n.id)}
                onDrag={(dx, dy) => handleNodeDrag(n.id, dx, dy)}
              />
            ))}
          </div>
          {/* Node details panel */}
          {node && (
            <div className="absolute top-8 right-8 w-80 bg-white border border-gray-200 rounded-lg shadow-lg p-6 z-50">
              <div className="flex items-center justify-between mb-2">
                <div className="font-bold text-lg">{node.type} Node</div>
                <button
                  className="p-1 rounded hover:bg-gray-100"
                  onClick={() => handleDeleteNode(node.id)}
                  title="Delete node"
                >
                  <Trash2 className="w-5 h-5 text-red-500" />
                </button>
              </div>
              <div className="text-sm text-gray-700 mb-2">Node ID: {node.id}</div>
              <div className="text-sm text-gray-700 mb-2">Position: ({Math.round(node.x)}, {Math.round(node.y)})</div>
              <div className="text-sm text-gray-700">[Node config fields here]</div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}