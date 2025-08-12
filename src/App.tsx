import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import People from "./pages/People";
import Products from "./pages/Products";
import PhoneSystemOrders from "./pages/PhoneSystemOrders";
import SystemHealth from "./pages/SystemHealth";
import Reports from "./pages/Reports";
import Activity from "./pages/Activity";
import Integrations from "./pages/Integrations";
import Network from "./pages/Network";
import Addons from "./pages/Addons";
import Inbox from "./pages/Inbox";
import DigitalWorkforce from "./pages/DigitalWorkforce";
import Devices from "./pages/Devices";
import Locations from "./pages/Locations";
import PhoneSystem from "./pages/PhoneSystem";
import JiveBilling from "./pages/JiveBilling";
import Settings from "./pages/Settings";
import { SideNav } from "@/components/SideNav";
import { TopBar } from "@/components/TopBar";
import { TertiaryMenu } from "@/components/TertiaryMenu";
import { HomeTertiaryMenu } from "@/components/HomeTertiaryMenu";
import { RightPanel } from "@/components/RightPanel";
import React, { useState } from "react";
import { X, Monitor } from "lucide-react";
import DialPlanEditor from "./pages/PhoneSystem/DialPlanEditor";
import AppPage from "./pages/AppPage";

type PanelMode = "table" | "setup" | "cart" | "notifications" | "help" | "gopilot" | null;

const PANEL_WIDTH = 340;
const NAVBAR_HEIGHT = 56; // px, matches TopBar h-14

function Layout() {
  // ...existing code...
  // (unchanged, omitted for brevity)
  return (
    <div className="flex flex-col min-h-0 h-full">
      <TopBar
        setupOpen={rightPanel === "setup"}
        setSetupOpen={v => v ? handleOpenSetupPanel() : handleClosePanel()}
        onOpenPanel={handleOpenPanel}
        onOpenGoPilotPanel={handleOpenGoPilotPanel}
      />
      <div className="flex flex-1 min-h-0 h-full overflow-hidden" style={{ position: "relative" }}>
        <SideNav expanded={sideNavExpanded} setExpanded={setSideNavExpanded} />
        {showTertiary && <TertiaryMenu />}
        {showInboxTertiary && null /* Inbox tertiary menu is rendered inside Inbox page */}
        {showDigitalWorkforceTertiary && null /* Digital Workforce tertiary menu is rendered inside DigitalWorkforce page */}
        {showJiveBillingTertiary && null /* Jive Billing tertiary menu is rendered inside JiveBilling page */}
        {showSettingsTertiary && null /* Settings tertiary menu is rendered inside Settings page */}
        {showHomeTertiary && <HomeTertiaryMenu />}
        <div
          className="flex-1 min-h-0 min-w-0 bg-white dark:bg-[#23272c] h-full relative overflow-y-auto"
          style={{
            marginRight: isPanelOpen ? `${PANEL_WIDTH}px` : 0,
            transition: "margin-right 0.3s cubic-bezier(.4,1,.4,1)",
          }}
        >
          <Routes>
            <Route path="/app" element={<AppPage />} />
            <Route path="/admin" element={<Products />} />
            <Route path="/admin/orders" element={<PhoneSystemOrders />} />
            <Route path="/admin/system-health" element={<SystemHealth />} />
            <Route path="/admin/reports" element={<Reports />} />
            <Route path="/admin/activity" element={<Activity />} />
            <Route path="/admin/integrations" element={<Integrations />} />
            <Route path="/admin/network" element={<Network />} />
            <Route path="/admin/addons" element={<Addons />} />
            <Route path="/admin/inbox/*" element={<Inbox />} />
            <Route path="/admin/digital-workforce/*" element={<DigitalWorkforce />} />
            <Route path="/admin/devices" element={<Devices />} />
            <Route path="/admin/locations" element={<Locations />} />
            <Route path="/admin/phone-system/*" element={<PhoneSystem />} />
            <Route path="/admin/jive-billing/*" element={<JiveBilling />} />
            <Route path="/admin/settings/*" element={<Settings />} />
            <Route
              path="/admin/people/*"
              element={
                <People
                  sideNavExpanded={sideNavExpanded}
                  onOpenTablePanel={handleOpenTablePanel}
                />
              }
            />
            {/* Redirect root to /admin */}
            <Route path="/" element={<Navigate to="/admin" replace />} />
            {/* NotFound for any other route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        {/* RightPanel is always rendered, but slides in/out with translate-x */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            height: "100%",
            width: PANEL_WIDTH,
            pointerEvents: isPanelOpen ? "auto" : "none",
            zIndex: 30,
            transition: "transform 0.3s cubic-bezier(.4,1,.4,1)",
            transform: isPanelOpen ? "translateX(0)" : `translateX(${PANEL_WIDTH}px)`,
            display: "flex",
          }}
        >
          <RightPanel
            type={rightPanel}
            open={isPanelOpen}
            onClose={handleClosePanel}
            tablePanelProps={
              rightPanel === "table"
                ? tablePanelProps
                : rightPanel === "gopilot"
                ? { ...goPilotPanelProps }
                : {}
            }
          />
        </div>
        {/* GoPilot Modal rendered at root if open */}
        {goPilotModalOpen && (
          <GoPilotModal
            onClose={() => setGoPilotModalOpen(false)}
            onTogglePanel={handleOpenGoPilotPanel}
          />
        )}
      </div>
    </div>
  );
}

// ...rest of the file unchanged...

const App = Layout;
export default App;