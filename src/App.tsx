import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route, useLocation, BrowserRouter } from "react-router-dom";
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
import Softphone from "./pages/Softphone";
import { AccountProvider } from "./context/AccountContext";
import { UserProvider } from "./context/UserContext";
import GoToWorkspace from "./pages/GoToWorkspace";
import { SessionRecordingProvider, useSessionRecording } from "./context/SessionRecordingContext";
import { SessionPlayer } from "./components/SessionPlayer";
import { RecordingConfirmationModal } from "./components/RecordingConfirmationModal";
import { StopRecordingButton } from "./components/StopRecordingButton";
import { RecordingCompleteToast } from "./components/RecordingCompleteToast";
import LicenseDetail from './pages/LicenseDetail';
import ResourceDetail from './pages/ResourceDetail';
import RoleDetail from './pages/RoleDetail';
import { DataCustomizationProvider } from "./context/DataCustomizationContext";

type PanelMode = "table" | "setup" | "cart" | "notifications" | "help" | "gopilot" | null;

const PANEL_WIDTH = 340;
const NAVBAR_HEIGHT = 56; // px, matches TopBar h-14

function GoPilotModal({ onClose, onTogglePanel }: { onClose: () => void; onTogglePanel: () => void }) {
  const [input, setInput] = React.useState("");
  const maxLen = 500;
  return (
    <div
      className="fixed z-[100] flex flex-col"
      style={{
        right: 32,
        top: 70,
        maxWidth: 420,
        minWidth: 340,
        minHeight: 220,
        width: "100%",
        pointerEvents: "auto",
      }}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full flex flex-col"
        style={{ minHeight: 220 }}
      >
        {/* Header */}
        <div className="flex items-center px-6 pt-6 pb-2">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-2xl text-black">Need help? Ask GoPilot</span>
            </div>
            <div className="text-xs text-gray-500 font-medium mt-0.5">Powered by OpenAI</div>
          </div>
          <button
            className="mr-2 p-1 rounded hover:bg-gray-100"
            aria-label="Show as panel"
            onClick={onTogglePanel}
            type="button"
          >
            <Monitor className="w-5 h-5 text-gray-700" />
          </button>
          <button
            className="p-1 rounded hover:bg-gray-100"
            aria-label="Close"
            onClick={onClose}
            type="button"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        {/* Intro message */}
        <div className="px-6 pt-4 pb-2">
          <div className="bg-gray-50 rounded-lg p-3 text-base text-gray-900 mb-3">
            Hi, I'm GoPilot! As your AI assistant, I can answer all kinds of questions about GoTo products and am always learning more.
          </div>
          <div className="bg-gray-50 rounded-lg p-3 text-base text-gray-900">
            Ask me a question like{" "}
            <a href="#" className="text-blue-600 underline hover:text-blue-800">How do I add a voicemail greeting?</a>
            {" "} ,{" "}
            <a href="#" className="text-blue-600 underline hover:text-blue-800">How do I add SMS to a phone number?</a>
            {" "}or jump right to a page by entering <span className="font-mono text-xs bg-gray-100 px-1 py-0.5 rounded">/</span> and the page you want to visit, like <span className="font-mono text-xs bg-gray-100 px-1 py-0.5 rounded">"/Users"</span>.
          </div>
        </div>
        {/* Chat area (empty for now) */}
        <div className="flex-1" />
        {/* Input bar */}
        <form
          className="px-6 pb-6 pt-2"
          onSubmit={e => {
            e.preventDefault();
            // No-op for now
          }}
        >
          <div className="flex items-end gap-2">
            <div className="flex-1 relative">
              <input
                className="w-full border border-gray-300 rounded-lg px-3 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="Ask a question or jump to a page"
                value={input}
                maxLength={maxLen}
                onChange={e => setInput(e.target.value)}
              />
              <button
                type="submit"
                className="absolute right-2 bottom-2 text-gray-400 hover:text-blue-600"
                tabIndex={-1}
                aria-label="Send"
                disabled={input.trim().length === 0}
              >
                <svg width="22" height="22" fill="none" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
          </div>
          <div className="text-xs text-gray-400 text-right mt-1">{input.length}/{maxLen}</div>
        </form>
      </div>
    </div>
  );
}

// Helper to detect if the current route is the dial plan editor
function useIsDialPlanEditor() {
  const location = useLocation();
  // Match /phone-system/dial-plans/:extension/edit exactly
  return /^\/phone-system\/dial-plans\/[^/]+\/edit$/.test(location.pathname);
}

const queryClient = new QueryClient();

function App() {
  return (
    <BrowserRouter>
      <AccountProvider>
        <UserProvider>
          <SessionRecordingProvider>
            <AppInner />
          </SessionRecordingProvider>
        </UserProvider>
      </AccountProvider>
    </BrowserRouter>
  );
}

function AppInner() {
  const isDialPlanEditor = useIsDialPlanEditor();
  const location = useLocation();
  const { isConfirmationModalOpen, setIsConfirmationModalOpen, confirmAndStartRecording } = useSessionRecording();

  // If /softphone, render ONLY the Softphone page (no nav, no top bar)
  if (location.pathname === "/softphone") {
    return (
      <Softphone />
    );
  }

  // If /phone-system/dial-plans/:extension/edit, render only the editor (no navs)
  if (isDialPlanEditor) {
    return (
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Routes>
            <Route path="/phone-system/dial-plans/:extension/edit" element={<DialPlanEditor />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </TooltipProvider>
      </QueryClientProvider>
    );
  }

  // All other routes: normal layout
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <SessionPlayer />
        <RecordingConfirmationModal
          open={isConfirmationModalOpen}
          onOpenChange={setIsConfirmationModalOpen}
          onConfirm={confirmAndStartRecording}
        />
        <StopRecordingButton />
        <RecordingCompleteToast />
        <DataCustomizationProvider>
          <Routes>
            <Route path="/app/*" element={<AppPage />} />
            <Route path="/goto-workspace" element={<GoToWorkspace />}>
              <Route path="license-detail/:licenseName" element={<LicenseDetail />} />
              <Route path="resource-detail/:resourceName" element={<ResourceDetail />} />
              <Route path="role-detail/:roleName" element={<RoleDetail />} />
            </Route>
            <Route path="*" element={<AdminLayout />} />
          </Routes>
        </DataCustomizationProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

function AdminLayout() {
  const location = useLocation();
  const showTertiary = location.pathname.startsWith("/people");
  const showInboxTertiary = location.pathname.startsWith("/inbox");
  const showDigitalWorkforceTertiary = location.pathname.startsWith("/digital-workforce");
  const showJiveBillingTertiary = location.pathname.startsWith("/jive-billing");
  const showSettingsTertiary = location.pathname.startsWith("/settings");
  const showHomeTertiary =
    location.pathname === "/" ||
    location.pathname === "/orders" ||
    location.pathname === "/system-health" ||
    location.pathname === "/reports" ||
    location.pathname === "/activity" ||
    location.pathname === "/integrations" ||
    location.pathname === "/network" ||
    location.pathname === "/addons";
  const [sideNavExpanded, setSideNavExpanded] = useState(true);

  // RightPanel state
  const [rightPanel, setRightPanel] = useState<PanelMode>(null);
  const [tablePanelProps, setTablePanelProps] = useState<any>({});
  // GoPilot modal state
  const [goPilotModalOpen, setGoPilotModalOpen] = useState(false);

  // Open setup as right panel in setup mode
  const handleOpenSetupPanel = () => {
    setRightPanel("setup");
    setTablePanelProps({});
    setGoPilotModalOpen(false);
    window.dispatchEvent(new CustomEvent("dyad-right-panel-change", { detail: { panel: "setup" } }));
  };

  // Toggle table panel in table mode
  const handleOpenTablePanel = (props: any) => {
    if (rightPanel === "table") {
      setRightPanel(null);
      setTablePanelProps({});
      setGoPilotModalOpen(false);
      window.dispatchEvent(new CustomEvent("dyad-right-panel-change", { detail: { panel: null } }));
    } else {
      setRightPanel("table");
      setTablePanelProps(props);
      setGoPilotModalOpen(false);
      window.dispatchEvent(new CustomEvent("dyad-right-panel-change", { detail: { panel: "table" } }));
    }
  };

  // Open GoPilot as panel
  const handleOpenGoPilotPanel = () => {
    setRightPanel("gopilot");
    setTablePanelProps({});
    setGoPilotModalOpen(false);
    window.dispatchEvent(new CustomEvent("dyad-right-panel-change", { detail: { panel: "gopilot" } }));
  };

  // Open GoPilot as modal
  const handleOpenGoPilotModal = () => {
    setRightPanel(null);
    setTablePanelProps({});
    setGoPilotModalOpen(true);
    window.dispatchEvent(new CustomEvent("dyad-right-panel-change", { detail: { panel: null } }));
  };

  // Open other panel modes
  const handleOpenPanel = (mode: Exclude<PanelMode, "table" | "gopilot" | null>) => {
    if (rightPanel === mode) {
      setRightPanel(null);
      setTablePanelProps({});
      setGoPilotModalOpen(false);
      window.dispatchEvent(new CustomEvent("dyad-right-panel-change", { detail: { panel: null } }));
    } else {
      setRightPanel(mode);
      setTablePanelProps({});
      setGoPilotModalOpen(false);
      window.dispatchEvent(new CustomEvent("dyad-right-panel-change", { detail: { panel: mode } }));
    }
  };

  const handleClosePanel = () => {
    setRightPanel(null);
    setTablePanelProps({});
    setGoPilotModalOpen(false);
    window.dispatchEvent(new CustomEvent("dyad-right-panel-change", { detail: { panel: null } }));
  };

  // Only render RightPanel when open and not in GoPilot modal mode
  const isPanelOpen = rightPanel !== null && !goPilotModalOpen;

  // For GoPilot panel/modal toggle: pass a callback to the panel to open modal and close panel
  const goPilotPanelProps = {
    onRequestModal: handleOpenGoPilotModal,
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <TopBar
        setupOpen={rightPanel === "setup"}
        setSetupOpen={v => v ? handleOpenSetupPanel() : handleClosePanel()}
        onOpenPanel={handleOpenPanel}
        onOpenGoPilotPanel={handleOpenGoPilotPanel}
      />
      <div className="flex flex-1 min-h-0 overflow-hidden" style={{ position: "relative" }}>
        <SideNav expanded={sideNavExpanded} setExpanded={setSideNavExpanded} />
        {showTertiary && <TertiaryMenu />}
        {showInboxTertiary && null /* Inbox tertiary menu is rendered inside Inbox page */}
        {showDigitalWorkforceTertiary && null /* Digital Workforce tertiary menu is rendered inside DigitalWorkforce page */}
        {showJiveBillingTertiary && null /* Jive Billing tertiary menu is rendered inside JiveBilling page */}
        {showSettingsTertiary && null /* Settings tertiary menu is rendered inside Settings page */}
        {showHomeTertiary && <HomeTertiaryMenu />}
        <div
          className="flex-1 min-h-0 min-w-0 bg-white dark:bg-[#23272c] h-full relative"
          style={{
            marginRight: isPanelOpen ? `${PANEL_WIDTH}px` : 0,
            transition: "margin-right 0.3s cubic-bezier(.4,1,.4,1)",
            overflow: "hidden",
          }}
        >
          <Routes>
            <Route index element={<Products />} />
            <Route path="orders" element={<PhoneSystemOrders />} />
            <Route path="system-health" element={<SystemHealth />} />
            <Route path="reports" element={<Reports />} />
            <Route path="activity" element={<Activity />} />
            <Route path="integrations" element={<Integrations />} />
            <Route path="network" element={<Network />} />
            <Route path="addons" element={<Addons />} />
            <Route path="inbox/*" element={<Inbox />} />
            <Route path="digital-workforce/*" element={<DigitalWorkforce />} />
            <Route path="devices" element={<Devices />} />
            <Route path="locations" element={<Locations />} />
            <Route path="phone-system/*" element={<PhoneSystem />} />
            <Route path="jive-billing/*" element={<JiveBilling />} />
            <Route path="settings/*" element={<Settings />} />
            <Route
              path="people/*"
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

export default App;