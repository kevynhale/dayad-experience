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

// ... NODE_TYPES, getMockConfig, getNodeOutputPosition, getNodeInputPosition, CanvasNode, CanvasEdge, normalizeExt ... (unchanged)

function getStartNodeOutputPosition() {
  // Start node is at left: 10, top: 50% of canvas (centered vertically)
  // Card minWidth: 180, minHeight: 70
  // Output dot is at right: -18, top: 50% of card
  // So x = 10 + 180, y = canvas height / 2
  // We'll use window.innerHeight / 2 for y, but in the editor, we want relative to the canvas
  // We'll compute this in the editor using the canvas' bounding rect
  return { x: 10 + 180, y: 0 }; // y will be set dynamically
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
    fromStart?: boolean;
  }>({ fromNodeId: null, fromPos: null, mouse: null, fromStart: false });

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

  // Deselect all nodes and start node
  function deselectAll() {
    setSelectedNode(null);
    setStartSelected(false);
  }

  // --- Connection logic ---
  function handleStartConnect(nodeId: string, fromPos: { x: number; y: number }) {
    setConnecting({ fromNodeId: nodeId, fromPos, mouse: null, fromStart: false });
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
      if (hoveredNodeId && hoveredNodeId !== nodeId) {
        setConfig(cfg => {
          const filtered = cfg.edges.filter(e => e.from !== nodeId);
          return {
            ...cfg,
            edges: [...filtered, { from: nodeId, to: hoveredNodeId }],
          };
        });
      }
      setConnecting({ fromNodeId: null, fromPos: null, mouse: null, fromStart: false });
      setHoveredNodeId(null);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    }
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }

  // --- Start node connection logic ---
  function handleStartNodeConnect(fromPos: { x: number; y: number }) {
    setConnecting({ fromNodeId: "__start__", fromPos, mouse: null, fromStart: true });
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
      if (hoveredNodeId) {
        setConfig(cfg => {
          // Only one outgoing edge from start node
          const filtered = cfg.edges.filter(e => e.from !== "__start__");
          return {
            ...cfg,
            edges: [...filtered, { from: "__start__", to: hoveredNodeId }],
          };
        });
      }
      setConnecting({ fromNodeId: null, fromPos: null, mouse: null, fromStart: false });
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
  // Compute start node output position relative to canvas
  let startNodeOutputPos = { x: 0, y: 0 };
  if (canvasRef.current) {
    const rect = canvasRef.current.getBoundingClientRect();
    startNodeOutputPos = {
      x: 10 + 180,
      y: rect.height / 2,
    };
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
        <main className="flex-1 relative overflow-auto" style={{ minWidth: 0, backgroundColor: "#e6ebec", backgroundImage: "url('data:image/svg+xml;utf8,<svg width=\"16\" height=\"16\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"1\" cy=\"1\" r=\"1\" fill=\"%23cfd8db\"/></svg>')", backgroundSize: "16px 16px", backgroundPosition: "0 0" }}>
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
            onStartConnect={pos => {
              // Compute y relative to canvas
              if (canvasRef.current) {
                const rect = canvasRef.current.getBoundingClientRect();
                handleStartNodeConnect({
                  x: 10 + 180,
                  y: rect.height / 2,
                });
              }
            }}
            isConnectingFrom={connecting.fromNodeId === "__start__"}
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
            {config.edges.map((edge, i) => {
              if (edge.from === "__start__") {
                // Start node edge: from start node output to node input
                const inpNode = config.nodes.find(n => n.id === edge.to);
                if (!inpNode) return null;
                // Start node output: x = 10 + 180, y = canvas height / 2
                const rect = canvasRef.current?.getBoundingClientRect();
                const startX = 10 + 180;
                const startY = rect ? rect.height / 2 : 0;
                const inp = getNodeInputPosition(inpNode);
                // Elbow: horizontal from startX to inp.x, then vertical to inp.y
                const elbowX = inp.x;
                const elbowY = startY;
                const pathData = `M ${startX} ${startY} L ${elbowX} ${elbowY} L ${inp.x} ${inp.y}`;
                return (
                  <svg key={"start-" + edge.to + "-" + i} className="absolute pointer-events-none" style={{ left: 0, top: 0, width: "100%", height: "100%", zIndex: 0 }}>
                    <path
                      d={pathData}
                      stroke="#222"
                      strokeWidth={2}
                      fill="none"
                      markerEnd="url(#arrowhead)"
                    />
                    <defs>
                      <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto" markerUnits="strokeWidth">
                        <polygon points="0 0, 8 4, 0 8" fill="#222" />
                      </marker>
                    </defs>
                  </svg>
                );
              }
              return (
                <CanvasEdge key={edge.from + "-" + edge.to + "-" + i} from={edge.from} to={edge.to} nodes={config.nodes} color="#222" />
              );
            })}
            {/* Render blue line if connecting */}
            {connecting.fromNodeId && connecting.fromPos && connecting.mouse && (
              (() => {
                // Elbow line: from fromPos to mouse, 90-degree
                const { x: x1, y: y1 } = connecting.fromPos;
                const { x: x2, y: y2 } = connecting.mouse;
                const elbowX = x2;
                const elbowY = y1;
                const pathData = `M ${x1} ${y1} L ${elbowX} ${elbowY} L ${x2} ${y2}`;
                return (
                  <svg className="absolute pointer-events-none" style={{ left: 0, top: 0, width: "100%", height: "100%", zIndex: 50 }}>
                    <path
                      d={pathData}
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
                );
              })()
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