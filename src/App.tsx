import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import People from "./pages/People";
import { SideNav } from "@/components/SideNav";
import { TopBar } from "@/components/TopBar";
import { TertiaryMenu } from "@/components/TertiaryMenu";
import { RightPanel } from "@/components/RightPanel";
import React, { useState } from "react";

type PanelMode = "table" | "setup" | "cart" | "notifications" | "help" | null;

const PANEL_WIDTH = 340;
const NAVBAR_HEIGHT = 56; // px, matches TopBar h-14

function Layout() {
  const location = useLocation();
  const showTertiary = location.pathname.startsWith("/people");
  const [sideNavExpanded, setSideNavExpanded] = useState(true);

  // RightPanel state
  const [rightPanel, setRightPanel] = useState<PanelMode>(null);
  const [tablePanelProps, setTablePanelProps] = useState<any>({});

  // Open setup as right panel in setup mode
  const handleOpenSetupPanel = () => {
    setRightPanel("setup");
    setTablePanelProps({});
    window.dispatchEvent(new CustomEvent("dyad-right-panel-change", { detail: { panel: "setup" } }));
  };

  // Open table panel in table mode
  const handleOpenTablePanel = (props: any) => {
    setRightPanel("table");
    setTablePanelProps(props);
    window.dispatchEvent(new CustomEvent("dyad-right-panel-change", { detail: { panel: "table" } }));
  };

  // Open other panel modes
  const handleOpenPanel = (mode: Exclude<PanelMode, "table" | null>) => {
    if (rightPanel === mode) {
      setRightPanel(null);
      setTablePanelProps({});
      window.dispatchEvent(new CustomEvent("dyad-right-panel-change", { detail: { panel: null } }));
    } else {
      setRightPanel(mode);
      setTablePanelProps({});
      window.dispatchEvent(new CustomEvent("dyad-right-panel-change", { detail: { panel: mode } }));
    }
  };

  const handleClosePanel = () => {
    setRightPanel(null);
    setTablePanelProps({});
    window.dispatchEvent(new CustomEvent("dyad-right-panel-change", { detail: { panel: null } }));
  };

  // Animate margin-right of main content to slide when right panel is open
  const isPanelOpen = rightPanel !== null;

  return (
    <div className="flex flex-col min-h-0 h-full">
      <TopBar
        setupOpen={rightPanel === "setup"}
        setSetupOpen={v => v ? handleOpenSetupPanel() : handleClosePanel()}
        onOpenPanel={handleOpenPanel}
      />
      <div className="flex flex-1 min-h-0 h-full overflow-hidden" style={{ position: "relative" }}>
        <SideNav expanded={sideNavExpanded} setExpanded={setSideNavExpanded} />
        {showTertiary && <TertiaryMenu />}
        <div
          className="flex-1 min-h-0 min-w-0 bg-white dark:bg-[#23272c] h-full relative transition-all duration-300"
          style={{
            overflow: "hidden",
            transition: "margin-right 0.3s cubic-bezier(.4,1,.4,1)",
            marginRight: isPanelOpen ? `${PANEL_WIDTH}px` : 0,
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
                />
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        {/* Only render RightPanel when open */}
        {isPanelOpen && (
          <RightPanel
            type={rightPanel}
            open={isPanelOpen}
            onClose={handleClosePanel}
            tablePanelProps={rightPanel === "table" ? tablePanelProps : {}}
          />
        )}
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