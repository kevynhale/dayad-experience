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
  // Always render the panel for animation, but slide it out when closed
  return (
    <div
      className={[
        "flex flex-col fixed top-14 right-0 z-30 bg-white dark:bg-[#23272c]",
        "transition-transform duration-300 ease-in-out",
        open && type ? "translate-x-0" : "translate-x-full",
      ].join(" ")}
      style={{
        width: PANEL_WIDTH,
        minWidth: PANEL_WIDTH,
        maxWidth: PANEL_WIDTH,
        height: `calc(100vh - ${NAVBAR_HEIGHT}px)`,
        // No border, no shadow
        // background: "white", // already set by Tailwind
        // Remove borderLeft and boxShadow
        // pointerEvents: open ? "auto" : "none",
      }}
      aria-hidden={!open}
    >
      {open && type ? (
        <ColumnSettingsPanel
          open={true}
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