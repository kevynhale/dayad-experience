import React from "react";
import { InboxTable } from "@/components/InboxTable";
import { RightPanel } from "@/components/RightPanel";
import { useNavigate } from "react-router-dom";
import { useInboxState } from "@/hooks/useInboxState";

const DEFAULT_VISIBLE = {
  name: true,
  channels: true,
  team: true,
};
const DEFAULT_ORDER = ["name", "channels", "team"] as const;
type ColumnKey = typeof DEFAULT_ORDER[number];

const PANEL_WIDTH = 340;

const Inboxes = () => {
  const [rightPanelOpen, setRightPanelOpen] = React.useState(false);
  const [visible, setVisible] = React.useState<Record<ColumnKey, boolean>>(DEFAULT_VISIBLE);
  const [density, setDensity] = React.useState<"comfortable" | "compact">("comfortable");
  const [columnOrder, setColumnOrder] = React.useState<ColumnKey[]>([...DEFAULT_ORDER]);
  const navigate = useNavigate();

  // Get shared inboxes state from context
  const { inboxes } = useInboxState();

  // Handler for opening the right panel with correct props
  function handleOpenTablePanel(props: any) {
    setRightPanelOpen(true);
  }

  // Handler for row click: navigate to detail view
  function handleRowClick(inbox: any) {
    navigate(`/inbox/inboxes/${inbox.id}`);
  }

  // Handlers for ColumnSettingsPanel
  const tablePanelProps = {
    visible,
    onToggle: (key: ColumnKey) => {
      if (key === "name") return; // Name is always visible
      setVisible((v) => ({ ...v, [key]: !v[key] }));
    },
    onReset: () => {
      setVisible(DEFAULT_VISIBLE);
      setDensity("comfortable");
      setColumnOrder([...DEFAULT_ORDER]);
    },
    density,
    onDensityChange: setDensity,
    columnOrder,
    onColumnOrderChange: setColumnOrder,
    mode: "table",
    onClose: () => setRightPanelOpen(false),
  };

  return (
    <div className="h-full w-full flex flex-col min-h-0 min-w-0 relative">
      <InboxTable
        inboxes={inboxes}
        onOpenTablePanel={handleOpenTablePanel}
        visible={visible}
        density={density}
        columnOrder={columnOrder}
        setVisible={setVisible}
        setDensity={setDensity}
        setColumnOrder={setColumnOrder}
        rightPanelOpen={rightPanelOpen}
        onRowClick={handleRowClick}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          height: "100%",
          width: PANEL_WIDTH,
          pointerEvents: rightPanelOpen ? "auto" : "none",
          zIndex: 30,
          transition: "transform 0.3s cubic-bezier(.4,1,.4,1)",
          transform: rightPanelOpen ? "translateX(0)" : `translateX(${PANEL_WIDTH}px)`,
          display: "flex",
        }}
      >
        <RightPanel
          type="table"
          open={rightPanelOpen}
          onClose={() => setRightPanelOpen(false)}
          tablePanelProps={tablePanelProps}
        />
      </div>
    </div>
  );
};

export default Inboxes;