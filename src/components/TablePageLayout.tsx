import React from "react";

type TablePageLayoutProps = {
  title: string;
  actions?: React.ReactNode;
  actionBar?: React.ReactNode;
  children: React.ReactNode; // The table or main content
  rightPanel?: React.ReactNode;
  rightPanelOpen?: boolean;
  panelWidth?: number;
};

export function TablePageLayout({
  title,
  actions,
  actionBar,
  children,
  rightPanel,
  rightPanelOpen = false,
  panelWidth = 340,
}: TablePageLayoutProps) {
  return (
    <div className="flex flex-row h-full w-full items-stretch relative">
      <div
        className="flex flex-col flex-1 min-h-0"
        style={{
          transition: "max-width 0.3s cubic-bezier(.4,1,.4,1)",
          maxWidth: rightPanelOpen ? `calc(100vw - ${panelWidth}px)` : "100vw",
        }}
      >
        <div className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-transparent z-10" style={{ maxWidth: "100vw" }}>
          <div className="flex items-center justify-between mb-4 gap-4 flex-wrap max-w-full">
            <h1 className="text-3xl font-bold">{title}</h1>
            {actions}
          </div>
          <div className="mb-2 max-w-full">{actionBar}</div>
        </div>
        {/* Main table area */}
        <div className="flex flex-col flex-1 min-h-0 px-6 pb-6 w-full max-w-full overflow-x-auto">
          {children}
        </div>
      </div>
      {/* Always render the panel for animation */}
      {rightPanel && (
        <div
          className={[
            "h-full bg-white shadow-lg border-l border-gray-200 flex flex-col relative transition-transform duration-300 ease-in-out",
            rightPanelOpen ? "translate-x-0" : "translate-x-full",
          ].join(" ")}
          style={{
            width: panelWidth,
            minWidth: panelWidth,
            maxWidth: panelWidth,
            willChange: "transform",
            pointerEvents: rightPanelOpen ? "auto" : "none",
          }}
          aria-hidden={!rightPanelOpen}
        >
          {rightPanel}
        </div>
      )}
    </div>
  );
}