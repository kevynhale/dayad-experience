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

function getNodeOutputPosition(node: any) {
  // For Simple dial: output dot is at right: -18, top: 60% of node height (minHeight: 120)
  // For default: right edge, vertical center
  if (node.type === "Simple dial") {
    const x = node.x + 280 + 0; // minWidth: 280, output dot is at right: -18, but for SVG, use right edge
    const y = node.y + 0.6 * 120; // minHeight: 120
    return { x, y };
  }
  // Default node: width 100, height 44
  return { x: node.x + 100, y: node.y + 22 };
}

function getNodeInputPosition(node: any) {
  // For Simple dial: left edge, vertical center
  if (node.type === "Simple dial") {
    return { x: node.x, y: node.y + 0.6 * 120 };
  }
  // Default node: left edge, vertical center
  return { x: node.x, y: node.y + 22 };
}

function CanvasNode({
  node,
  selected,
  onSelect,
  onDrag,
  onStartConnect,
  isConnectingFrom,
}: {
  node: any;
  selected: boolean;
  onSelect: () => void;
  onDrag: (dx: number, dy: number) => void;
  onStartConnect: (nodeId: string, outputPos: { x: number; y: number }) => void;
  isConnectingFrom: boolean;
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

  // Output dot logic
  const outputPos = getNodeOutputPosition(node);

  // For Simple dial node
  if (node.type === "Simple dial") {
    return (
      <div
        className="absolute"
        style={{
          left: node.x,
          top: node.y,
          zIndex: selected ? 10 : 1,
          cursor: "pointer",
          minWidth: 280,
          minHeight: 120,
        }}
        onMouseDown={handleMouseDown}
        onClick={e => {
          e.stopPropagation();
          onSelect();
        }}
      >
        <SimpleDialNodeCard selected={selected} />
        {/* Output dot */}
        <div
          className="absolute"
          style={{
            right: -18,
            top: "60%",
            transform: "translateY(-50%)",
            zIndex: 20,
          }}
        >
          <span
            className="block rounded-full border-2"
            style={{
              width: 18,
              height: 18,
              background: isConnectingFrom ? "#3b82f6" : "#fff",
              borderColor: isConnectingFrom ? "#3b82f6" : "#888",
              cursor: "crosshair",
              boxShadow: isConnectingFrom ? "0 0 0 2px #3b82f6" : undefined,
              transition: "background 0.1s, border-color 0.1s",
            }}
            onMouseDown={e => {
              e.stopPropagation();
              const rect = (e.target as HTMLElement).getBoundingClientRect();
              // Use outputPos for SVG
              onStartConnect(node.id, {
                x: node.x + 280,
                y: node.y + 0.6 * 120,
              });
            }}
          />
        </div>
      </div>
    );
  }

  // Default node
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
        {/* Output dot */}
        <span
          className="block rounded-full border-2 ml-2"
          style={{
            width: 18,
            height: 18,
            background: isConnectingFrom ? "#3b82f6" : "#fff",
            borderColor: isConnectingFrom ? "#3b82f6" : "#888",
            cursor: "crosshair",
            boxShadow: isConnectingFrom ? "0 0 0 2px #3b82f6" : undefined,
            transition: "background 0.1s, border-color 0.1s",
          }}
          onMouseDown={e => {
            e.stopPropagation();
            onStartConnect(node.id, {
              x: node.x + 100,
              y: node.y + 22,
            });
          }}
        />
      </div>
    </div>
  );
}

// Draws a 90-degree elbow connector between nodes
function CanvasEdge({ from, to, nodes, color = "#222" }: { from: string; to: string; nodes: any[]; color?: string }) {
  const n1 = nodes.find(n => n.id === from);
  const n2 = nodes.find(n => n.id === to);
  if (!n1 || !n2) return null;
  // Output of n1 to input of n2
  const out = getNodeOutputPosition(n1);
  const inp = getNodeInputPosition(n2);

  // Elbow: horizontal from source to inp.x, then vertical to inp.y
  const elbowX = inp.x;
  const elbowY = out.y;

  const pathData = `M ${out.x} ${out.y} L ${elbowX} ${elbowY} L ${inp.x} ${inp.y}`;

  return (
    <svg className="absolute pointer-events-none" style={{ left: 0, top: 0, width: "100%", height: "100%", zIndex: 0 }}>
      <path
        d={pathData}
        stroke={color}
        strokeWidth={2}
        fill="none"
        markerEnd="url(#arrowhead)"
      />
      <defs>
        <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto" markerUnits="strokeWidth">
          <polygon points="0 0, 8 4, 0 8" fill={color} />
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

  // --- Connection state ---
  const [connecting, setConnecting] = useState<{
    fromNodeId: string | null;
    fromPos: { x: number; y: number } | null;
    mouse: { x: number; y: number } | null;
  }>({ fromNodeId: null, fromPos: null, mouse: null });

  // Track which node is being hovered for connection
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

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

  // --- Connection logic ---
  function handleStartConnect(nodeId: string, fromPos: { x: number; y: number }) {
    setConnecting({ fromNodeId: nodeId, fromPos, mouse: null });
    // Listen for mousemove/up on window
    function onMove(e: MouseEvent) {
      const rect = canvasRef.current?.getBoundingClientRect();
      setConnecting(c => ({
        ...c,
        mouse: rect
          ? { x: e.clientX - rect.left, y: e.clientY - rect.top }
          : { x: e.clientX, y: e.clientY },
      }));
    }
    function onUp(e: MouseEvent) {
      // Check if mouse is over a node
      if (hoveredNodeId && hoveredNodeId !== nodeId) {
        // Only allow one outgoing edge per node for now
        setConfig(cfg => {
          // Remove any existing edge from this node
          const filtered = cfg.edges.filter(e => e.from !== nodeId);
          return {
            ...cfg,
            edges: [...filtered, { from: nodeId, to: hoveredNodeId }],
          };
        });
      }
      setConnecting({ fromNodeId: null, fromPos: null, mouse: null });
      setHoveredNodeId(null);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    }
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }

  // For node hover detection during connect
  function handleNodeMouseEnter(nodeId: string) {
    if (connecting.fromNodeId) setHoveredNodeId(nodeId);
  }
  function handleNodeMouseLeave(nodeId: string) {
    if (connecting.fromNodeId && hoveredNodeId === nodeId) setHoveredNodeId(null);
  }

  // --- Render ---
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
            {/* Render edges (black) */}
            {config.edges.map((edge, i) => (
              <CanvasEdge key={edge.from + "-" + edge.to + "-" + i} from={edge.from} to={edge.to} nodes={config.nodes} color="#222" />
            ))}
            {/* Render blue line if connecting */}
            {connecting.fromNodeId && connecting.fromPos && connecting.mouse && (
              <svg className="absolute pointer-events-none" style={{ left: 0, top: 0, width: "100%", height: "100%", zIndex: 50 }}>
                <path
                  d={`M ${connecting.fromPos.x} ${connecting.fromPos.y} L ${connecting.mouse.x} ${connecting.mouse.y}`}
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="none"
                  markerEnd="url(#arrowhead-blue)"
                />
                <defs>
                  <marker id="arrowhead-blue" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto" markerUnits="strokeWidth">
                    <polygon points="0 0, 8 4, 0 8" fill="#3b82f6" />
                  </marker>
                </defs>
              </svg>
            )}
            {/* Render nodes */}
            {config.nodes.map(n => (
              <div
                key={n.id}
                onMouseEnter={() => handleNodeMouseEnter(n.id)}
                onMouseLeave={() => handleNodeMouseLeave(n.id)}
                style={{ position: "absolute", left: n.x, top: n.y, zIndex: 10 }}
              >
                <CanvasNode
                  node={n}
                  selected={selectedNode === n.id}
                  onSelect={() => {
                    setSelectedNode(n.id);
                    setStartSelected(false);
                  }}
                  onDrag={(dx, dy) => handleNodeDrag(n.id, dx, dy)}
                  onStartConnect={handleStartConnect}
                  isConnectingFrom={connecting.fromNodeId === n.id}
                />
                {/* Highlight input area if hovered during connect */}
                {connecting.fromNodeId &&
                  hoveredNodeId === n.id &&
                  connecting.fromNodeId !== n.id && (
                    <div
                      className="absolute"
                      style={{
                        left: 0,
                        top: 0,
                        width: n.type === "Simple dial" ? 280 : 100,
                        height: n.type === "Simple dial" ? 120 : 44,
                        border: "2px solid #3b82f6",
                        borderRadius: 12,
                        pointerEvents: "none",
                        boxSizing: "border-box",
                        zIndex: 99,
                      }}
                    />
                  )}
              </div>
            ))}
          </div>
        </main>
        <DialPlanInspectorPanel expanded={inspectorExpanded} setExpanded={setInspectorExpanded} />
      </div>
    </div>
  );
}