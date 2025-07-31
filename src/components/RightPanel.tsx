import React from "react";
import { ColumnSettingsPanel } from "@/components/ColumnSettingsPanel";

type RightPanelType = "table" | null;

type TablePanelProps = {
  onClose: () => void;
  visible?: Record<string, boolean>;
  onToggle?: (key: any) => void;
  onReset?: () => void;
  density?: "comfortable" | "compact";
  onDensityChange?: (d: "comfortable" | "compact") => void;
  columnOrder?: string[];
  onColumnOrderChange?: (order: string[]) => void;
  mode?: "table" | "setup";
};

type RightPanelProps = {
  type: RightPanelType;
  open: boolean;
  onClose: () => void;
  tablePanelProps?: TablePanelProps;
};

const PANEL_WIDTH = 380;

export function RightPanel({
  type,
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
      {type === "table" && open && tablePanelProps && (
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