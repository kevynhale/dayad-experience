import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import People from "./pages/People";
import Users from "./pages/Users";
import { SideNav } from "@/components/SideNav";
import { TopBar } from "@/components/TopBar";
import { TertiaryMenu } from "@/components/TertiaryMenu";
import { RightPanel } from "@/components/RightPanel";
import React, { useState, useRef } from "react";

const SETUP_PANEL_WIDTH = 380;

function Layout() {
  const location = useLocation();
  // Show tertiary menu only on /people and its subroutes
  const showTertiary = location.pathname.startsWith("/people");

  // SideNav expanded/collapsed state
  const [sideNavExpanded, setSideNavExpanded] = useState(true);

  // Right panel state
  // type: "setup" | "table" | null
  const [rightPanel, setRightPanel] = useState<"setup" | "table" | null>(null);

  // Table panel state (lifted up from UserTable)
  const [tablePanelProps, setTablePanelProps] = useState<any>(null);

  // Handler to open setup panel
  const handleOpenSetupPanel = () => {
    setRightPanel("setup");
  };

  // Handler to open table panel, props come from UserTable
  const handleOpenTablePanel = (props: any) => {
    setTablePanelProps(props);
    setRightPanel("table");
  };

  // Handler to close any panel
  const handleClosePanel = () => {
    setRightPanel(null);
  };

  // Pass open/close handlers to children
  return (
    <div className="flex flex-col min-h-0 h-full">
      <TopBar setupOpen={rightPanel === "setup"} setSetupOpen={v => v ? handleOpenSetupPanel() : handleClosePanel()} />
      <div className="flex flex-1 min-h-0 h-full overflow-hidden">
        <SideNav expanded={sideNavExpanded} setExpanded={setSideNavExpanded} />
        {showTertiary && <TertiaryMenu />}
        {/* Main content and RightPanel overlay */}
        <div
          className="flex-1 min-h-0 min-w-0 bg-white dark:bg-[#23272c] h-full relative transition-all duration-300"
          style={{
            overflow: "hidden",
          }}
        >
          <Routes>
            <Route path="/" element={<Index />} />
            <Route
              path="/people/*"
              element={
                <People
                  sideNavExpanded={sideNavExpanded}
                  onOpenTablePanel={handleOpenTablePanel}
                  rightPanelOpen={rightPanel === "table"}
                  onClosePanel={handleClosePanel}
                />
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <RightPanel
            type={rightPanel}
            open={rightPanel !== null}
            onClose={handleClosePanel}
            setupPanelProps={{ onClose: handleClosePanel }}
            tablePanelProps={tablePanelProps ? { ...tablePanelProps, onClose: handleClosePanel } : undefined}
          />
        </div>
      </div>
    </div>
  );
}

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;