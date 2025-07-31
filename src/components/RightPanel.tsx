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

export function RightPanel({
  type,
  open,
  onClose,
  tablePanelProps,
}: RightPanelProps) {
  // Always render the panel for animation, but slide it out when closed
  return (
    <div
      className={[
        "flex flex-col bg-white dark:bg-[#23272c]",
        "transition-transform duration-300 ease-in-out",
        open && type ? "translate-x-0" : "translate-x-full",
        "border-l border-gray-200 dark:border-[#23272c]",
        "shadow-none m-0 p-0",
        "fixed right-0 top-0 bottom-0 z-40", // fixed to right for smooth slide
      ].join(" ")}
      style={{
        width: PANEL_WIDTH,
        minWidth: PANEL_WIDTH,
        maxWidth: PANEL_WIDTH,
        height: "100%",
        flexShrink: 0,
        pointerEvents: open && type ? "auto" : "none",
      }}
      aria-hidden={!open}
    >
      {type ? (
        <ColumnSettingsPanel
          open={open}
          onOpenChange={(v) => {
            if (!v) onClose();
          }}
          {...(tablePanelProps || {})}
          mode={type}
        />
      ) : null}
    </div>
  );
}