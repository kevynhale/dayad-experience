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
import React, { useState } from "react";

function Layout() {
  const location = useLocation();
  // Show tertiary menu only on /people and its subroutes
  const showTertiary = location.pathname.startsWith("/people");

  // SideNav expanded/collapsed state
  const [sideNavExpanded, setSideNavExpanded] = useState(true);

  // SideNav width: 176px expanded, 64px collapsed
  const sideNavWidth = sideNavExpanded ? 176 : 64;
  // TertiaryMenu width: 220px (min-w-[220px])
  const tertiaryMenuWidth = showTertiary ? 220 : 0;

  return (
    <div className="flex flex-col min-h-0 h-full">
      <TopBar />
      <div className="flex flex-1 min-h-0 h-full w-full">
        {/* SideNav */}
        <div style={{ width: sideNavWidth, minWidth: sideNavWidth }}>
          <SideNav expanded={sideNavExpanded} setExpanded={setSideNavExpanded} />
        </div>
        {/* TertiaryMenu */}
        {showTertiary && (
          <div style={{ width: tertiaryMenuWidth, minWidth: tertiaryMenuWidth }}>
            <TertiaryMenu />
          </div>
        )}
        {/* Main content area (flexes to fill remaining space) */}
        <div className="flex-1 min-h-0 bg-white h-full flex flex-col">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/people/*" element={<People sideNavExpanded={sideNavExpanded} />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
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