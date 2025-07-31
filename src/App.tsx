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

function Layout() {
  const location = useLocation();
  const showTertiary = location.pathname.startsWith("/people");
  const [sideNavExpanded, setSideNavExpanded] = useState(true);

  // RightPanel state
  const [rightPanelOpen, setRightPanelOpen] = useState(false);
  const [tablePanelProps, setTablePanelProps] = useState<any>({});

  // Open right panel (always table settings)
  const openTablePanel = () => setRightPanelOpen(true);
  const closeTablePanel = () => setRightPanelOpen(false);

  // TopBar: clicking any icon opens the right panel
  const handleOpenPanel = () => setRightPanelOpen(true);

  return (
    <div className="flex flex-col min-h-0 h-full">
      <TopBar
        setupOpen={rightPanelOpen}
        setSetupOpen={v => v ? openTablePanel() : closeTablePanel()}
        onOpenPanel={handleOpenPanel}
      />
      <div className="flex flex-1 min-h-0 h-full overflow-hidden">
        <SideNav expanded={sideNavExpanded} setExpanded={setSideNavExpanded} />
        {showTertiary && <TertiaryMenu />}
        <div className="flex-1 min-h-0 min-w-0 bg-white dark:bg-[#23272c] h-full relative transition-all duration-300" style={{ overflow: "hidden" }}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route
              path="/people/*"
              element={
                <People
                  sideNavExpanded={sideNavExpanded}
                  onOpenTablePanel={openTablePanel}
                  setTablePanelProps={setTablePanelProps}
                  openTablePanel={openTablePanel}
                  closeTablePanel={closeTablePanel}
                  tablePanelOpen={rightPanelOpen}
                  tablePanelProps={tablePanelProps}
                />
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <RightPanel
          open={rightPanelOpen}
          onClose={closeTablePanel}
          tablePanelProps={tablePanelProps}
        />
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