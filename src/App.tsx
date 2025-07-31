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
import { SetupPanel } from "@/components/SetupPanel";
import React, { useState } from "react";

const SETUP_PANEL_WIDTH = 380;
const TOPBAR_HEIGHT = 56; // px, matches h-14

type RightPanel = "setup" | "table" | null;

function Layout() {
  const location = useLocation();
  const showTertiary = location.pathname.startsWith("/people");
  const [sideNavExpanded, setSideNavExpanded] = useState(true);

  // Only one right panel can be open at a time
  const [rightPanel, setRightPanel] = useState<RightPanel>(null);

  // Helper for UserTable to open/close the modify table panel
  const handleOpenTablePanel = (open: boolean) => {
    setRightPanel(open ? "table" : null);
  };

  // Helper for TopBar to open/close the setup panel
  const handleOpenSetupPanel = (open: boolean) => {
    setRightPanel(open ? "setup" : null);
  };

  // Margin for main content if a panel is open
  const marginRight = rightPanel ? SETUP_PANEL_WIDTH : 0;

  return (
    <div className="flex flex-col min-h-0 h-full">
      <TopBar
        setupOpen={rightPanel === "setup"}
        setSetupOpen={handleOpenSetupPanel}
      />
      <div className="flex flex-1 min-h-0 h-full">
        <SideNav expanded={sideNavExpanded} setExpanded={setSideNavExpanded} />
        {showTertiary && <TertiaryMenu />}
        {/* Main content and right panel side by side */}
        <div
          className="flex-1 min-h-0 min-w-0 bg-white dark:bg-[#23272c] h-full relative transition-all duration-300"
          style={{
            marginRight,
            transition: "margin-right 0.3s cubic-bezier(.4,1,.4,1)",
          }}
        >
          <Routes>
            <Route
              path="/"
              element={<Index />}
            />
            <Route
              path="/people/*"
              element={
                <People
                  sideNavExpanded={sideNavExpanded}
                  openTablePanel={rightPanel === "table"}
                  setOpenTablePanel={handleOpenTablePanel}
                  closeOtherPanels={() => setRightPanel("table")}
                />
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        {/* Right panel container, always below TopBar */}
        <div
          className="fixed right-0 transition-transform duration-300 ease-in-out z-30"
          style={{
            width: SETUP_PANEL_WIDTH,
            minWidth: SETUP_PANEL_WIDTH,
            maxWidth: SETUP_PANEL_WIDTH,
            top: TOPBAR_HEIGHT,
            height: `calc(100vh - ${TOPBAR_HEIGHT}px)`,
            transform: rightPanel
              ? "translateX(0)"
              : `translateX(${SETUP_PANEL_WIDTH}px)`,
            pointerEvents: rightPanel ? "auto" : "none",
          }}
          aria-hidden={!rightPanel}
        >
          {/* SetupPanel */}
          <SetupPanel
            open={rightPanel === "setup"}
            onClose={() => setRightPanel(null)}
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