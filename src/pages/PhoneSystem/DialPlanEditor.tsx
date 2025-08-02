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

// Mock node types
const NODE_TYPES = [
  { type: "Start", color: "#60a5fa" },
  { type: "Menu", color: "#fbbf24" },
  { type: "PlayMessage", color: "#34d399" },
  { type: "Voicemail", color: "#f87171" },
  { type: "Transfer", color: "#818cf8" },
  { type: "Simple dial", color: "#a05a2c" },
];

// Empty config by default
function getMockConfig(extension: string) {
  return {
    nodes: [],
    edges: [],
  };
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

  // Render SimpleDialNodeCard for "Simple dial" node, otherwise fallback to default
  if (node.type === "Simple dial") {
    return (
      <div
        className="absolute"
        style={{
          left: node.x,
          top: node.y,
          zIndex: selected ? 10 : 1,
          cursor: "pointer",
        }}
        onMouseDown={handleMouseDown}
        onClick={e => {
          e.stopPropagation();
          onSelect();
        }}
      >
        <SimpleDialNodeCard selected={selected} />
      </div>
    );
  }

  const nodeType = NODE_TYPES.find(n => n.type === node.type);
  return (
    <div
      className={`absolute flex flex-col items-center shadow-md cursor-pointer select-none transition border-2 ${selected ? "border-blue-600" : "border-transparent"}`}
      style={{
        left: node.x,
        top: node.y,
        minWidth: 100,
        minHeight: 44,
        zIndex: selected ? 10 : 1,
        background: "#fff",
        borderRadius: 10,
        boxShadow: "0 2px 8px 0 rgba(60,60,60,0.10)",
        userSelect: "none",
        fontSize: 13,
      }}
      onMouseDown={handleMouseDown}
      onClick={e => {
        e.stopPropagation();
        onSelect();
      }}
    >
      <div className="flex items-center gap-2 px-3 py-2 w-full">
        <span
          className="w-2.5 h-2.5 rounded-full"
          style={{ background: nodeType?.color || "#ddd" }}
        />
        <span className="font-semibold text-sm">{node.type}</span>
        <Move className="w-4 h-4 ml-auto text-gray-400" />
      </div>
    </div>
  );
}

// Draws a 90-degree elbow connector between nodes
function CanvasEdge({ from, to, nodes }: { from: string; to: string; nodes: any[] }) {
  const n1 = nodes.find(n => n.id === from);
  const n2 = nodes.find(n => n.id === to);
  if (!n1 || !n2) return null;
  // Node center points
  const x1 = n1.x + 50, y1 = n1.y + 22;
  const x2 = n2.x + 50, y2 = n2.y + 22;

  // Elbow: horizontal from source to x2, then vertical to target
  const elbowX = x2;
  const elbowY = y1;

  const pathData = `M ${x1} ${y1} L ${elbowX} ${elbowY} L ${x2} ${y2}`;

  return (
    <svg className="absolute pointer-events-none" style={{ left: 0, top: 0, width: "100%", height: "100%", zIndex: 0 }}>
      <path
        d={pathData}
        stroke="#888"
        strokeWidth={2}
        fill="none"
        markerEnd="url(#arrowhead)"
      />
      <defs>
        <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto" markerUnits="strokeWidth">
          <polygon points="0 0, 8 4, 0 8" fill="#888" />
        </marker>
      </defs>
    </svg>
  );
}

function normalizeExt(ext: string | number | undefined | null) {
  return String(ext || "").replace(/\s+/g, "");
}

export default function DialPlanEditor() {
  const { extension } = useParams<{ extension: string }>();
  const navigate = useNavigate();
  const { data } = useAccount();

  const extStr = normalizeExt(extension);

  let dialPlan = data.dialPlans.find(
    (p) => normalizeExt(p.extension) === extStr
  );
  if (!dialPlan) {
    const extNoLeadingZeros = extStr.replace(/^0+/, "");
    dialPlan = data.dialPlans.find(
      (p) =>
        normalizeExt(p.extension) === extNoLeadingZeros ||
        normalizeExt(p.extension).replace(/^0+/, "") === extNoLeadingZeros
    );
  }

  const planName = dialPlan ? dialPlan.name : "";
  const planExt = dialPlan ? dialPlan.extension : extension || "";

  // Find the phone number routed to this dial plan (if any)
  let linkedNumber: string | null = null;
  if (dialPlan && Array.isArray(data.phoneNumbers)) {
    const found = data.phoneNumbers.find(
      (pn) =>
        pn.routeTo &&
        pn.routeTo.type === "Dial plan" &&
        normalizeExt(pn.routeTo.extension) === normalizeExt(dialPlan.extension)
    );
    if (found) {
      linkedNumber = found.number;
    }
  }

  const [config, setConfig] = useState(() => getMockConfig(extStr));
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [startSelected, setStartSelected] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [inspectorExpanded, setInspectorExpanded] = useState(true);

  function handleDrop(e: React.DragEvent) {
    const type = e.dataTransfer.getData("application/node-type");
    if (!type) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    const x = e.clientX - (rect?.left || 0) - 50;
    const y = e.clientY - (rect?.top || 0) - 22;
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

  const node = config.nodes.find(n => n.id === selectedNode);

  function handleClose() {
    navigate("/phone-system/dial-plans");
  }

  // SVG dot: 1px circle at 0,0 in a 16x16 grid, color #cfd8db
  const graphBg = {
    backgroundColor: "#e6ebec",
    backgroundImage:
      "url('data:image/svg+xml;utf8,<svg width=\"16\" height=\"16\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"1\" cy=\"1\" r=\"1\" fill=\"%23cfd8db\"/></svg>')",
    backgroundSize: "16px 16px",
    backgroundPosition: "0 0",
  };

  // Deselect all nodes and start node
  function deselectAll() {
    setSelectedNode(null);
    setStartSelected(false);
  }

  return (
    <div className="flex flex-col h-screen w-screen" style={{ background: "#e6ebec" }}>
      <DialPlanEditorTopBar name={planName || "(Dial plan not found)"} extension={planExt} onClose={handleClose} />
      {!dialPlan && (
        <div className="p-4 text-red-600 bg-red-50 border-b border-red-200 text-sm">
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
        <DialPlanNodeLibrarySidebar expanded={sidebarExpanded} setExpanded={setSidebarExpanded} />
        <main className="flex-1 relative overflow-auto" style={{ minWidth: 0, ...graphBg }}>
          {/* Static Start Node Card */}
          <StartNodeCard
            extension={planExt}
            number={linkedNumber}
            selected={startSelected}
            onSelect={() => {
              setStartSelected(true);
              setSelectedNode(null);
            }}
            onDeselect={() => setStartSelected(false)}
          />
          <div
            ref={canvasRef}
            className="relative w-full h-full"
            style={{ minHeight: 600, cursor: "grab" }}
            onDrop={handleDrop}
            onDragOver={e => e.preventDefault()}
            onClick={() => deselectAll()}
          >
            {config.edges.map((edge, i) => (
              <CanvasEdge key={edge.from + "-" + edge.to + "-" + i} from={edge.from} to={edge.to} nodes={config.nodes} />
            ))}
            {config.nodes.map(n => (
              <CanvasNode
                key={n.id}
                node={n}
                selected={selectedNode === n.id}
                onSelect={() => {
                  setSelectedNode(n.id);
                  setStartSelected(false);
                }}
                onDrag={(dx, dy) => handleNodeDrag(n.id, dx, dy)}
              />
            ))}
          </div>
          {node && (
            <div className="absolute top-8 right-8 w-72 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-50 text-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="font-bold text-base">{node.type} Node</div>
                <button
                  className="p-1 rounded hover:bg-gray-100"
                  onClick={() => handleDeleteNode(node.id)}
                  title="Delete node"
                >
                  <Trash2 className="w-5 h-5 text-red-500" />
                </button>
              </div>
              <div className="text-xs text-gray-700 mb-2">Node ID: {node.id}</div>
              <div className="text-xs text-gray-700 mb-2">Position: ({Math.round(node.x)}, {Math.round(node.y)})</div>
              <div className="text-xs text-gray-700">[Node config fields here]</div>
            </div>
          )}
        </main>
        <DialPlanInspectorPanel expanded={inspectorExpanded} setExpanded={setInspectorExpanded} />
      </div>
    </div>
  );
}