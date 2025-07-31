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

function Layout() {
  const location = useLocation();
  // Show tertiary menu only on /people and its subroutes
  const showTertiary = location.pathname.startsWith("/people");

  // SideNav expanded/collapsed state
  const [sideNavExpanded, setSideNavExpanded] = useState(true);

  // SetupPanel open state
  const [setupOpen, setSetupOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-0 h-full">
      <TopBar setupOpen={setupOpen} setSetupOpen={setSetupOpen} />
      <div className="flex flex-1 min-h-0 h-full">
        <SideNav expanded={sideNavExpanded} setExpanded={setSideNavExpanded} />
        {showTertiary && <TertiaryMenu />}
        {/* Main content and SetupPanel side by side */}
        <div className="flex flex-1 min-h-0 h-full relative transition-all duration-300">
          <div
            className="flex-1 min-h-0 min-w-0 bg-white dark:bg-[#23272c] h-full transition-all duration-300"
            style={{
              marginRight: setupOpen ? SETUP_PANEL_WIDTH : 0,
              transition: "margin-right 0.3s cubic-bezier(.4,1,.4,1)",
            }}
          >
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/people/*" element={<People sideNavExpanded={sideNavExpanded} />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          {/* SetupPanel slides in/out and pushes content left, always below TopBar */}
          <div
            className="h-full transition-transform duration-300 ease-in-out"
            style={{
              width: SETUP_PANEL_WIDTH,
              minWidth: SETUP_PANEL_WIDTH,
              maxWidth: SETUP_PANEL_WIDTH,
              transform: setupOpen ? "translateX(0)" : `translateX(${SETUP_PANEL_WIDTH}px)`,
              pointerEvents: setupOpen ? "auto" : "none",
              zIndex: 30,
              position: "relative",
            }}
            aria-hidden={!setupOpen}
          >
            <SetupPanel open={setupOpen} onClose={() => setSetupOpen(false)} />
          </div>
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