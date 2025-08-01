import React, { useState } from "react";
import { InboxTable, INBOXES } from "@/components/InboxTable";
import { RightPanel } from "@/components/RightPanel";

const INBOX_COLUMNS = [
  { key: "name", label: "Name", locked: true },
  { key: "channels", label: "Channels" },
  { key: "team", label: "Team" },
] as const;

type ColumnKey = typeof INBOX_COLUMNS[number]["key"];

const DEFAULT_VISIBLE: Record<ColumnKey, boolean> = {
  name: true,
  channels: true,
  team: true,
};

const DEFAULT_ORDER: ColumnKey[] = ["name", "channels", "team"];

const Inboxes = () => {
  // State for right panel
  const [panelOpen, setPanelOpen] = useState(false);
  const [panelProps, setPanelProps] = useState<any>({});

  // State for table columns
  const [visible, setVisible] = useState<Record<ColumnKey, boolean>>(DEFAULT_VISIBLE);
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [columnOrder, setColumnOrder] = useState<ColumnKey[]>([...DEFAULT_ORDER]);

  // Handler for Modify Table icon
  function handleOpenTablePanel(props: any) {
    setPanelProps({
      ...props,
      visible,
      onToggle: (key: ColumnKey) => setVisible((v) => ({ ...v, [key]: !v[key] })),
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
    });
    setPanelOpen(true);
  }

  return (
    <div className="p-8 h-full w-full flex flex-col relative">
      <InboxTable
        inboxes={INBOXES}
        onOpenTablePanel={handleOpenTablePanel}
        visible={visible}
        density={density}
        columnOrder={columnOrder}
        setVisible={setVisible}
        setDensity={setDensity}
        setColumnOrder={setColumnOrder}
      />
      <RightPanel
        type="table"
        open={panelOpen}
        onClose={() => setPanelOpen(false)}
        tablePanelProps={{
          ...panelProps,
          open: panelOpen,
          onOpenChange: (v: boolean) => setPanelOpen(v),
        }}
      />
    </div>
  );
};

export default Inboxes;