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

// --- Node types and helpers ---
const NODE_WIDTH = 280;
const OUTPUT_DOT_OFFSET = 9; // center of 18px dot at right:-18
const INPUT_DOT_OFFSET = 0; // left edge
const NODE_HEIGHT = 120;
const NODE_VERTICAL_OFFSET = 0.6 * NODE_HEIGHT;
const ARROW_OFFSET = 6; // px: how far left of the node the arrow tip sits
const WRAP_MARGIN = 40; // px: how far to wrap around the node if needed

const NODE_TYPES = [
  { type: "Simple dial", color: "#a05a2c" },
];

function getMockConfig(extension: string) {
  // Always return a default node for demo
  return {
    nodes: [
      {
        id: "n1",
        type: "Simple dial",
        x: 350,
        y: 200,
      },
    ],
    edges: [],
  };
}

function getNodeOutputPosition(node: any) {
  // Output dot is at right: -18, width: 18px, so center is node.x + NODE_WIDTH + 9
  return {
    x: node.x + NODE_WIDTH + OUTPUT_DOT_OFFSET,
    y: node.y + NODE_VERTICAL_OFFSET,
  };
}

function getNodeInputPosition(node: any) {
  // Input is at ARROW_OFFSET left of the node, vertically centered
  return {
    x: node.x - ARROW_OFFSET,
    y: node.y + NODE_VERTICAL_OFFSET,
  };
}

function getStartNodeOutputPosition(canvasRef: React.RefObject<HTMLDivElement>) {
  if (!canvasRef.current) return { x: 0, y: 0 };
  const canvasRect = canvasRef.current.getBoundingClientRect();
  const nodeLeft = 10;
  const nodeTop = canvasRect.height / 2 - 35;
  // Output dot is at nodeLeft + 180 + 9
  const outputX = nodeLeft + 180 + 9;
  const outputY = nodeTop + 35;
  return { x: outputX, y: outputY };
}

// Improved elbow routing: always enters node from left, wraps if needed
function ElbowLine({ from, to, color = "#3b82f6", width = 2, markerEnd }: { from: { x: number; y: number }, to: { x: number; y: number }, color?: string, width?: number, markerEnd?: string }) {
  let points: { x: number; y: number }[] = [];
  // If from.x is to the right of to.x, classic elbow
  if (from.x >= to.x) {
    const midX = from.x + (to.x - from.x) * 0.5;
    points = [
      { x: from.x, y: from.y },
      { x: midX, y: from.y },
      { x: midX, y: to.y },
      { x: to.x, y: to.y },
    ];
  } else {
    // from.x < to.x: wrap around left
    // Go left to wrapX, then vertical to to.y, then right to to.x
    const wrapX = Math.min(from.x, to.x) - WRAP_MARGIN;
    points = [
      { x: from.x, y: from.y },
      { x: wrapX, y: from.y },
      { x: wrapX, y: to.y },
      { x: to.x, y: to.y },
    ];
  }
  // Build SVG path
  const pathData = points.reduce(
    (acc, pt, i) => acc + (i === 0 ? `M ${pt.x} ${pt.y}` : ` L ${pt.x} ${pt.y}`),
    ""
  );
  return (
    <svg className="absolute pointer-events-none" style={{ left: 0, top: 0, width: "100%", height: "100%", zIndex: 50 }}>
      <path
        d={pathData}
        stroke={color}
        strokeWidth={width}
        fill="none"
        markerEnd={markerEnd}
      />
      <defs>
        {/* Larger, fatter arrowhead, tip at (12,8), base at (0,3)-(0,13) */}
        <marker id="arrowhead-black" markerWidth="12" markerHeight="16" refX="12" refY="8" orient="auto" markerUnits="userSpaceOnUse">
          <polygon points="0,3 0,13 12,8" fill="#222" />
        </marker>
        <marker id="arrowhead-blue" markerWidth="12" markerHeight="16" refX="12" refY="8" orient="auto" markerUnits="userSpaceOnUse">
          <polygon points="0,3 0,13 12,8" fill="#3b82f6" />
        </marker>
      </defs>
    </svg>
  );
}

function CanvasEdge({ from, to, nodes, color = "#222" }: { from: string; to: string; nodes: any[]; color?: string }) {
  let out, inp;
  if (from === "start") {
    return null;
  } else {
    const n1 = nodes.find(n => n.id === from);
    const n2 = nodes.find(n => n.id === to);
    if (!n1 || !n2) return null;
    out = getNodeOutputPosition(n1);
    inp = getNodeInputPosition(n2);
  }
  return (
    <ElbowLine from={out} to={inp} color={color} width={2} markerEnd="url(#arrowhead-black)" />
  );
}

function CanvasNode({
  node,
  selected,
  onSelect,
  onDrag,
  onStartConnect,
  isConnectingFrom,
  onMouseEnter,
  onMouseLeave,
  highlight,
}: {
  node: any;
  selected: boolean;
  onSelect: () => void;
  onDrag: (dx: number, dy: number) => void;
  onStartConnect: (nodeId: string, outputPos: { x: number; y: number }) => void;
  isConnectingFrom: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  highlight?: boolean;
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

  if (node.type === "Simple dial") {
    return (
      <div
        className="absolute"
        style={{
          left: node.x,
          top: node.y,
          zIndex: selected ? 10 : 1,
          cursor: "pointer",
          minWidth: NODE_WIDTH,
          minHeight: NODE_HEIGHT,
          border: highlight ? "2px solid #3b82f6" : undefined,
          borderRadius: highlight ? 12 : undefined,
          boxSizing: "border-box",
        }}
        onMouseDown={handleMouseDown}
        onClick={e => {
          e.stopPropagation();
          onSelect();
        }}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        {/* Input arrowhead (SVG) at center left, slightly outside node */}
        <svg
          style={{
            position: "absolute",
            left: -ARROW_OFFSET - 12, // 12px arrow marker width
            top: NODE_VERTICAL_OFFSET - 8, // center vertically, markerHeight/2
            pointerEvents: "none",
            zIndex: 20,
          }}
          width={12}
          height={16}
        >
          <polygon points="0,3 0,13 12,8" fill="#222" />
        </svg>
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
              onStartConnect(node.id, {
                x: node.x + NODE_WIDTH + OUTPUT_DOT_OFFSET,
                y: node.y + NODE_VERTICAL_OFFSET,
              });
            }}
          />
        </div>
      </div>
    );
  }
  return null;
}

export default function DialPlanEditor() {
  const { extension } = useParams<{ extension: string }>();
  const navigate = useNavigate();
  const { data } = useAccount();

  const extStr = String(extension || "").replace(/\s+/g, "");

  let dialPlan = data.dialPlans.find(
    (p) => String(p.extension).replace(/\s+/g, "") === extStr
  );
  if (!dialPlan) {
    const extNoLeadingZeros = extStr.replace(/^0+/, "");
    dialPlan = data.dialPlans.find(
      (p) =>
        String(p.extension).replace(/\s+/g, "") === extNoLeadingZeros ||
        String(p.extension).replace(/\s+/g, "").replace(/^0+/, "") === extNoLeadingZeros
    );
  }

  const planName = dialPlan ? dialPlan.name : "";
  const planExt = dialPlan ? dialPlan.extension : extension || "";

  let linkedNumber: string | null = null;
  if (dialPlan && Array.isArray(data.phoneNumbers)) {
    const found = data.phoneNumbers.find(
      (pn) =>
        pn.routeTo &&
        pn.routeTo.type === "Dial plan" &&
        String(pn.routeTo.extension).replace(/\s+/g, "") === String(dialPlan.extension).replace(/\s+/g, "")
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

  const [connecting, setConnecting] = useState<{
    fromNodeId: string | null;
    fromPos: { x: number; y: number } | null;
    mouse: { x: number; y: number } | null;
  }>({ fromNodeId: null, fromPos: null, mouse: null });

  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const hoveredNodeIdRef = useRef<string | null>(null);
  hoveredNodeIdRef.current = hoveredNodeId;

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

  function deselectAll() {
    setSelectedNode(null);
    setStartSelected(false);
  }

  function handleStartConnect(nodeId: string, fromPos: { x: number; y: number }) {
    setConnecting({ fromNodeId: nodeId, fromPos, mouse: null });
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
      const hovered = hoveredNodeIdRef.current;
      if (
        hovered &&
        hovered !== nodeId &&
        hovered !== "start"
      ) {
        setConfig(cfg => {
          const filtered = cfg.edges.filter(e => e.from !== nodeId);
          return {
            ...cfg,
            edges: [...filtered, { from: nodeId, to: hovered }],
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

  function handleNodeMouseEnter(nodeId: string) {
    if (connecting.fromNodeId) setHoveredNodeId(nodeId);
  }
  function handleNodeMouseLeave(nodeId: string) {
    if (connecting.fromNodeId && hoveredNodeId === nodeId) setHoveredNodeId(null);
  }

  function handleStartNodeConnect(fromPos?: { x: number; y: number }) {
    let pos = fromPos;
    if (!pos && canvasRef.current) {
      pos = getStartNodeOutputPosition(canvasRef);
    }
    if (!pos) return;
    setConnecting({ fromNodeId: "start", fromPos: pos, mouse: null });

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
      const hovered = hoveredNodeIdRef.current;
      if (
        hovered &&
        hovered !== "start"
      ) {
        setConfig(cfg => {
          const filtered = cfg.edges.filter(e => e.from !== "start");
          return {
            ...cfg,
            edges: [...filtered, { from: "start", to: hovered }],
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

  const startEdge = config.edges.find(e => e.from === "start");
  let startEdgeTo = startEdge ? startEdge.to : null;
  let startEdgeToNode = startEdgeTo ? config.nodes.find(n => n.id === startEdgeTo) : null;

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
        <main className="flex-1 relative overflow-auto" style={{ minWidth: 0, background: "#e6ebec" }}>
          <StartNodeCard
            extension={planExt}
            number={linkedNumber}
            selected={startSelected}
            onSelect={() => {
              setStartSelected(true);
              setSelectedNode(null);
            }}
            onDeselect={() => setStartSelected(false)}
            onStartConnect={handleStartNodeConnect}
            isConnectingFrom={connecting.fromNodeId === "start"}
            getOutputPosition={() => getStartNodeOutputPosition(canvasRef)}
          />
          <div
            ref={canvasRef}
            className="relative w-full h-full"
            style={{ minHeight: 600, cursor: "grab" }}
            onDrop={handleDrop}
            onDragOver={e => e.preventDefault()}
            onClick={() => deselectAll()}
          >
            {config.edges.map((edge, i) =>
              edge.from === "start" && startEdgeToNode ? (
                <ElbowLine
                  key={"start-" + edge.to}
                  from={getStartNodeOutputPosition(canvasRef)}
                  to={getNodeInputPosition(startEdgeToNode)}
                  color="#222"
                  width={2}
                  markerEnd="url(#arrowhead-black)"
                />
              ) : (
                <CanvasEdge key={edge.from + "-" + edge.to + "-" + i} from={edge.from} to={edge.to} nodes={config.nodes} color="#222" />
              )
            )}
            {connecting.fromNodeId && connecting.fromPos && connecting.mouse && (
              <ElbowLine
                from={connecting.fromPos}
                to={connecting.mouse}
                color="#3b82f6"
                width={2}
                markerEnd="url(#arrowhead-blue)"
              />
            )}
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
                onStartConnect={handleStartConnect}
                isConnectingFrom={connecting.fromNodeId === n.id}
                onMouseEnter={() => handleNodeMouseEnter(n.id)}
                onMouseLeave={() => handleNodeMouseLeave(n.id)}
                highlight={connecting.fromNodeId && hoveredNodeId === n.id && connecting.fromNodeId !== n.id}
              />
            ))}
          </div>
        </main>
        <DialPlanInspectorPanel expanded={inspectorExpanded} setExpanded={setInspectorExpanded} />
      </div>
    </div>
  );
}