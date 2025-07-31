import React from "react";
import { ColumnSettingsPanel } from "@/components/ColumnSettingsPanel";

type TablePanelProps = React.ComponentProps<typeof ColumnSettingsPanel>;

type RightPanelProps = {
  open: boolean;
  onClose: () => void;
  tablePanelProps: TablePanelProps;
};

const PANEL_WIDTH = 380;

export function RightPanel({
  open,
  onClose,
  tablePanelProps,
}: RightPanelProps) {
  return (
    <div
      className="h-full absolute top-0 right-0 transition-transform duration-300 ease-in-out"
      style={{
        width: PANEL_WIDTH,
        minWidth: PANEL_WIDTH,
        maxWidth: PANEL_WIDTH,
        transform: open ? "translateX(0)" : "translateX(100%)",
        zIndex: 30,
        pointerEvents: open ? "auto" : "none",
      }}
      aria-hidden={!open}
    >
      {open && (
        <ColumnSettingsPanel
          open={true}
          onOpenChange={(v) => {
            if (!v) onClose();
          }}
          {...tablePanelProps}
        />
      )}
    </div>
  );
}