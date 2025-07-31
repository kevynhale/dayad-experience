import React from "react";
import { ColumnSettingsPanel } from "@/components/ColumnSettingsPanel";

type PanelMode = "table" | "setup" | "cart" | "notifications" | "help";
type RightPanelType = PanelMode | null;

type TablePanelProps = {
  onClose: () => void;
  visible?: Record<string, boolean>;
  onToggle?: (key: any) => void;
  onReset?: () => void;
  density?: "comfortable" | "compact";
  onDensityChange?: (d: "comfortable" | "compact") => void;
  columnOrder?: string[];
  onColumnOrderChange?: (order: string[]) => void;
  mode?: PanelMode;
};

type RightPanelProps = {
  type: RightPanelType;
  open: boolean;
  onClose: () => void;
  tablePanelProps?: TablePanelProps;
};

const PANEL_WIDTH = 340;
const NAVBAR_HEIGHT = 56; // px, matches TopBar h-14

export function RightPanel({
  type,
  open,
  onClose,
  tablePanelProps,
}: RightPanelProps) {
  // Render as a flex child, not absolute, and sticky under navbar
  return open && type ? (
    <div
      className="flex flex-col"
      style={{
        width: PANEL_WIDTH,
        minWidth: PANEL_WIDTH,
        maxWidth: PANEL_WIDTH,
        height: `calc(100vh - ${NAVBAR_HEIGHT}px)`,
        position: "sticky",
        top: NAVBAR_HEIGHT,
        zIndex: 30,
        background: "white",
        boxShadow: "0 0 16px 0 rgba(0,0,0,0.04)",
        borderLeft: "1px solid #e5e7eb",
      }}
      aria-hidden={!open}
    >
      <ColumnSettingsPanel
        open={true}
        onOpenChange={(v) => {
          if (!v) onClose();
        }}
        {...(tablePanelProps || {})}
        mode={type}
      />
    </div>
  ) : null;
}