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
    <div className="flex flex-row h-full min-h-0 min-w-0 items-stretch relative">
      <div className="flex flex-col flex-1 min-h-0 min-w-0">
        {/* Header and action bar with horizontal padding */}
        <div className="flex flex-col gap-0 px-6 pt-8 pb-2 bg-transparent z-10 min-w-0">
          <div className="flex items-center justify-between mb-4 gap-4 flex-wrap min-w-0">
            <h1 className="text-3xl font-bold">{title}</h1>
            {actions}
          </div>
          <div className="mb-2 min-w-0">{actionBar}</div>
        </div>
        {/* Main table area: NO horizontal padding, min-w-0, overflow-x-auto */}
        <div className="flex-1 min-h-0 min-w-0 flex flex-col">
          <div className="flex-1 min-h-0 min-w-0 flex flex-col overflow-x-auto">
            {children}
          </div>
        </div>
      </div>
      {/* Only render the panel in the DOM when rightPanelOpen is true */}
      {rightPanelOpen && rightPanel && (
        <div
          className="h-full bg-white shadow-lg border-l border-gray-200 flex flex-col transition-transform duration-300 ease-in-out z-30"
          style={{
            width: panelWidth,
            minWidth: panelWidth,
            maxWidth: panelWidth,
            willChange: "transform",
          }}
        >
          {rightPanel}
        </div>
      )}
    </div>
  );
}