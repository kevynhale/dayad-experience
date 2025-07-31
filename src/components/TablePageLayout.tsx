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
        className="flex flex-col flex-1 min-h-0 transition-[max-width] duration-300"
        style={{
          maxWidth: rightPanelOpen
            ? `calc(100vw - ${panelWidth}px)`
            : "100vw",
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
      {/* Only render the panel in the DOM when rightPanelOpen is true */}
      {rightPanel && (
        <div
          className={[
            "h-full bg-white shadow-lg border-l border-gray-200 flex flex-col absolute top-0 right-0 transition-transform duration-300 ease-in-out z-30",
            rightPanelOpen ? "translate-x-0" : "translate-x-full pointer-events-none",
          ].join(" ")}
          style={{
            width: panelWidth,
            minWidth: panelWidth,
            maxWidth: panelWidth,
            willChange: "transform",
          }}
          aria-hidden={!rightPanelOpen}
        >
          {rightPanel}
        </div>
      )}
    </div>
  );
}