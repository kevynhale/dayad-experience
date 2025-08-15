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
const OUTPUT_DOT_OFFSET = 9;
const INPUT_DOT_OFFSET = 0;
const NODE_HEIGHT = 120;
const NODE_VERTICAL_OFFSET = 0.6 * NODE_HEIGHT;
const ARROW_OFFSET = 8;

const NODE_TYPES = [
  { type: "Simple dial", color: "#a05a2c" },
];

const START_NODE_WIDTH = 180;
const START_NODE_HEIGHT = 70;
const START_CIRCLE_SIZE = 14;

function getMockConfig(extension: string) {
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
  return {
    x: node.x + NODE_WIDTH + OUTPUT_DOT_OFFSET,
    y: node.y + NODE_VERTICAL_OFFSET,
  };
}

function getNodeInputPosition(node: any) {
  return {
    x: node.x - ARROW_OFFSET,
    y: node.y + NODE_VERTICAL_OFFSET,
  };
}

// Start node position (fixed, but should pan/zoom with canvas)
function getStartNodeCanvasPosition() {
  // Place at x:10, y: center of canvas (before pan/zoom)
  return { x: 10, y: 300 };
}
function getStartNodeOutputPositionFromPanZoom(canvasRect: DOMRect | null, pan: { x: number; y: number }, zoom: number) {
  // Used for edge drawing: get the output dot position in canvas coordinates
  // The output dot is at right: -CIRCLE_SIZE/2, top: 1/3 from top - CIRCLE_SIZE/2
  const nodeLeft = 10 + pan.x;
  const nodeTop = 300 + pan.y;
  const outputX = nodeLeft + START_NODE_WIDTH - (START_CIRCLE_SIZE / 2) + (START_CIRCLE_SIZE / 2);
  const outputY = nodeTop + (START_NODE_HEIGHT / 3) + 1;
  return { x: outputX * zoom, y: outputY * zoom };
}

function ElbowLine({ from, to, color = "#3b82f6", width = 2, markerEnd }: { from: { x: number; y: number }, to: { x: number; y: number }, color?: string, width?: number, markerEnd?: string }) {
  const midX = from.x + (to.x - from.x) * 0.5;
  const pathData = `M ${from.x} ${from.y} L ${midX} ${from.y} L ${midX} ${to.y} L ${to.x} ${to.y}`;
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
        <marker id="arrowhead-black" markerWidth="8" markerHeight="12" refX="8" refY="6" orient="auto" markerUnits="userSpaceOnUse">
          <polygon points="0,3 0,9 8,6" fill="#222" />
        </marker>
        <marker id="arrowhead-blue" markerWidth="8" markerHeight="12" refX="8" refY="6" orient="auto" markerUnits="userSpaceOnUse">
          <polygon points="0,3 0,9 8,6" fill="#3b82f6" />
        </marker>
        <marker id="arrowhead-green" markerWidth="8" markerHeight="12" refX="8" refY="6" orient="auto" markerUnits="userSpaceOnUse">
          <polygon points="0,3 0,9 8,6" fill="#22c55e" />
        </marker>
      </defs>
    </svg>
  );
}

function CanvasEdge({ from, to, nodes, color = "#222", pan, zoom, canvasRect }: { from: string; to: string; nodes: any[]; color?: string; pan: { x: number; y: number }; zoom: number; canvasRect: DOMRect | null }) {
  let out, inp;
  if (from === "start") {
    out = getStartNodeOutputPositionFromPanZoom(canvasRect, pan, zoom);
    const n2 = nodes.find(n => n.id === to);
    if (!n2) return null;
    inp = {
      x: (n2.x + pan.x - ARROW_OFFSET) * zoom,
      y: (n2.y + pan.y + NODE_VERTICAL_OFFSET) * zoom,
    };
  } else {
    const n1 = nodes.find(n => n.id === from);
    const n2 = nodes.find(n => n.id === to);
    if (!n1 || !n2) return null;
    out = {
      x: (n1.x + pan.x + NODE_WIDTH + OUTPUT_DOT_OFFSET) * zoom,
      y: (n1.y + pan.y + NODE_VERTICAL_OFFSET) * zoom,
    };
    inp = {
      x: (n2.x + pan.x - ARROW_OFFSET) * zoom,
      y: (n2.y + pan.y + NODE_VERTICAL_OFFSET) * zoom,
    };
  }
  return (
    <ElbowLine from={out} to={inp} color={color} width={2} markerEnd={color === "#22c55e" ? "url(#arrowhead-green)" : "url(#arrowhead-black)"} />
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
  pan,
  zoom,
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
  pan: { x: number; y: number };
  zoom: number;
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
    const dx = (e.clientX - dragStart.current.x) / zoom;
    const dy = (e.clientY - dragStart.current.y) / zoom;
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
          left: (node.x + pan.x) * zoom,
          top: (node.y + pan.y) * zoom,
          zIndex: selected ? 10 : 1,
          cursor: "pointer",
          minWidth: 240 * zoom,
          minHeight: 100 * zoom,
          border: highlight ? "2px solid #3b82f6" : undefined,
          borderRadius: highlight ? 12 : undefined,
          boxSizing: "border-box",
          transform: `scale(${zoom})`,
          transformOrigin: "top left",
        }}
        onMouseDown={handleMouseDown}
        onClick={e => {
          e.stopPropagation();
          onSelect();
        }}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <SimpleDialNodeCard selected={selected} />
      </div>
    );
  }
  return null;
}

// --- Zoom Control Component ---
function ZoomControl({ zoom, setZoom }: { zoom: number; setZoom: (z: number | ((prevZoom: number) => number)) => void }) {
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
        right: 36,
        bottom: 36,
        zIndex: 100,
        pointerEvents: "auto",
      }}
    >
      <div className="flex items-center bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden" style={{ minWidth: 140 }}>
        <button
          className="px-5 py-2 text-2xl font-bold text-gray-800 hover:bg-gray-50 focus:outline-none border-r border-gray-200"
          onClick={handleMinus}
          aria-label="Zoom out"
          style={{ lineHeight: 1, minWidth: 44 }}
        >
          –
        </button>
        <div className="px-5 py-2 text-lg font-semibold text-gray-900 select-none" style={{ minWidth: 60, textAlign: "center" }}>
          {percent}%
        </div>
        <button
          className="px-5 py-2 text-2xl font-bold text-gray-800 hover:bg-gray-50 focus:outline-none border-l border-gray-200"
          onClick={handlePlus}
          aria-label="Zoom in"
          style={{ lineHeight: 1, minWidth: 44 }}
        >
          +
        </button>
      </div>
    </div>
  );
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

  // --- Zoom and pan state ---
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [panning, setPanning] = useState(false);
  const panStart = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  // For edge drawing, get canvas rect
  const [canvasRect, setCanvasRect] = useState<DOMRect | null>(null);

  // --- Panning logic ---
  function handleCanvasMouseDown(e: React.MouseEvent) {
    // Only start panning if not clicking on a node (target is the canvas itself)
    if (e.target !== canvasRef.current) return;
    setPanning(true);
    panStart.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
    window.addEventListener("mousemove", handleCanvasMouseMove);
    window.addEventListener("mouseup", handleCanvasMouseUp);
  }
  function handleCanvasMouseMove(e: MouseEvent) {
    if (!panStart.current) return;
    const dx = (e.clientX - panStart.current.x) / zoom;
    const dy = (e.clientY - panStart.current.y) / zoom;
    setPan({
      x: panStart.current.panX + dx,
      y: panStart.current.panY + dy,
    });
  }
  function handleCanvasMouseUp() {
    setPanning(false);
    panStart.current = null;
    window.removeEventListener("mousemove", handleCanvasMouseMove);
    window.removeEventListener("mouseup", handleCanvasMouseUp);
  }

  // Update canvasRect for edge drawing
  React.useLayoutEffect(() => {
    if (canvasRef.current) {
      setCanvasRect(canvasRef.current.getBoundingClientRect());
    }
  }, [zoom, pan]);

  function handleDrop(e: React.DragEvent) {
    const type = e.dataTransfer.getData("application/node-type");
    if (!type) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    // Adjust for pan/zoom
    const x = (e.clientX - (rect?.left || 0)) / zoom - pan.x - 50;
    const y = (e.clientY - (rect?.top || 0)) / zoom - pan.y - 22;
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
          ? { x: (e.clientX - rect.left) / zoom, y: (e.clientY - rect.top) / zoom }
          : { x: e.clientX / zoom, y: e.clientY / zoom },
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
    // Use the output position of the start node in canvas coordinates
    let pos = fromPos;
    if (!pos && canvasRef.current) {
      pos = getStartNodeOutputPositionFromPanZoom(canvasRect, pan, zoom);
    }
    if (!pos) return;
    setConnecting({ fromNodeId: "start", fromPos: pos, mouse: null });

    function onMove(e: MouseEvent) {
      const rect = canvasRef.current?.getBoundingClientRect();
      setConnecting(c => ({
        ...c,
        mouse: rect
          ? { x: (e.clientX - rect.left) / zoom, y: (e.clientY - rect.top) / zoom }
          : { x: e.clientX / zoom, y: e.clientY / zoom },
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

  const gridDot = encodeURIComponent(
    `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="2" cy="2" r="1.5" fill="#e5e7eb"/></svg>`
  );
  const gridBg = `url("image/svg+xml,${gridDot}")`;

  function isEdgeSelected(edge: { from: string; to: string }) {
    if (startSelected && edge.from === "start") return true;
    if (selectedNode && (edge.from === selectedNode || edge.to === selectedNode)) return true;
    return false;
  }

  // Start node position (canvas coordinates)
  const startNodePos = getStartNodeCanvasPosition();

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
      <div className="flex flex-1 min-h-0 relative">
        <DialPlanNodeLibrarySidebar expanded={sidebarExpanded} setExpanded={setSidebarExpanded} />
        <main className="flex-1 relative overflow-auto" style={{ minWidth: 0, background: "#e6ebec" }}>
          <div
            ref={canvasRef}
            className="relative w-full h-full"
            style={{
              minHeight: 600,
              cursor: panning ? "grabbing" : "grab",
              backgroundImage: gridBg,
              backgroundRepeat: "repeat",
              backgroundPosition: "0 0",
              overflow: "visible",
              userSelect: panning ? "none" : undefined,
            }}
            onDrop={handleDrop}
            onDragOver={e => e.preventDefault()}
            onClick={() => deselectAll()}
            onMouseDown={handleCanvasMouseDown}
          >
            {/* Scaled and panned content */}
            <div
              style={{
                transform: `translate(${pan.x * zoom}px, ${pan.y * zoom}px) scale(${zoom})`,
                transformOrigin: "top left",
                width: "100%",
                height: "100%",
                position: "relative",
                zIndex: 1,
              }}
            >
              {/* Start node */}
              <div
                className="absolute"
                style={{
                  left: startNodePos.x,
                  top: startNodePos.y,
                  zIndex: 10,
                }}
                tabIndex={0}
              >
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
                  getOutputPosition={() => getStartNodeOutputPositionFromPanZoom(canvasRect, pan, zoom)}
                />
              </div>
              {/* Edges */}
              {config.edges.map((edge, i) =>
                <CanvasEdge
                  key={edge.from + "-" + edge.to + "-" + i}
                  from={edge.from}
                  to={edge.to}
                  nodes={config.nodes}
                  color={
                    isEdgeSelected(edge)
                      ? "#22c55e"
                      : "#222"
                  }
                  pan={pan}
                  zoom={zoom}
                  canvasRect={canvasRect}
                />
              )}
              {/* Dragging edge */}
              {connecting.fromNodeId && connecting.fromPos && connecting.mouse && (
                <ElbowLine
                  from={{
                    x: connecting.fromPos.x * zoom,
                    y: connecting.fromPos.y * zoom,
                  }}
                  to={{
                    x: connecting.mouse.x * zoom,
                    y: connecting.mouse.y * zoom,
                  }}
                  color="#3b82f6"
                  width={2}
                  markerEnd="url(#arrowhead-blue)"
                />
              )}
              {/* Nodes */}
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
                  pan={pan}
                  zoom={zoom}
                />
              ))}
            </div>
            {/* Zoom control, absolutely positioned in bottom right of editor viewport */}
            <ZoomControl zoom={zoom} setZoom={setZoom} />
          </div>
        </main>
        <DialPlanInspectorPanel expanded={inspectorExpanded} setExpanded={setInspectorExpanded} />
      </div>
    </div>
  );
}