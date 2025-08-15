import { Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import AppInbox from "./app/Inbox";
import AppMeetings from "./app/Meetings";
import AppEngage from "./app/Engage";
import AppContacts from "./app/Contacts";
import AppContactCenter from "./app/ContactCenter";
import AppWebinars from "./app/Webinars";
import AppAnalytics from "./app/Analytics";
import Phone from "./app/Phone";
import { AppTopBar } from "@/components/AppTopBar";
import { AppSideNav } from "@/components/AppSideNav";
import { AppInspectorPanel } from "@/components/AppInspectorPanel";
import React from "react";
import { CampaignProvider } from "@/context/CampaignContext";
import { InboxFilterProvider } from "@/context/InboxFilterContext";

// New imports for inbox subpages
import AllInboxes from "./app/inbox/AllInboxes";
import ClosedConversations from "./app/inbox/ClosedConversations";
import CampaignsPageRoutes from "./app/inbox/Campaigns";
import CampaignDetail from "./app/inbox/CampaignDetail";
import DirectChats from "./app/inbox/DirectChats";
import TeamChats from "./app/inbox/TeamChats";
import AppSettings from "./app/Settings";

const TOPBAR_HEIGHT = 46;

const AppHome = () => (
  <div className="flex-1 p-8">
    <h1 className="text-4xl font-bold mb-4">Phone</h1>
    <p className="text-lg text-gray-600">This is the Phone page under the App section. Here you can manage your phone system features.</p>
  </div>
);

const getAppTabFromPath = (pathname: string) => {
  if (pathname.startsWith("/app/phone")) return "phone";
  if (pathname.startsWith("/app/inbox")) return "inbox";
  if (pathname.startsWith("/app/meetings")) return "meetings";
  if (pathname.startsWith("/app/engage")) return "engage";
  if (pathname.startsWith("/app/contacts")) return "contacts";
  if (pathname.startsWith("/app/contact-center")) return "contact-center";
  if (pathname.startsWith("/app/webinars")) return "webinars";
  if (pathname.startsWith("/app/analytics")) return "analytics";
  if (pathname.startsWith("/app/settings")) return "settings";
  return "";
};

function AppLayout() {
  const location = useLocation();
  const tab = getAppTabFromPath(location.pathname);

  const showInspector = tab !== "settings";

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <AppTopBar />
      <div className="flex flex-1 min-h-0">
        <AppSideNav />
        {showInspector && (
          <div
            className="min-h-0 flex flex-col"
            style={{
              width: "100%",
              maxWidth: 270,
              minWidth: 0,
              flexShrink: 0,
              height: `calc(100vh - ${TOPBAR_HEIGHT}px)`,
            }}
          >
            <AppInspectorPanel tab={tab} />
          </div>
        )}
        <div className="flex-1 min-h-0 flex">
          <div className="flex-1 min-h-0">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

const AppPage = () => (
  <CampaignProvider>
    <InboxFilterProvider>
      <Routes>
        <Route path="app" element={<AppLayout />}>
          <Route index element={<Navigate to="phone" replace />} />
          <Route path="phone/*" element={<Phone />} />
          {/* Redirect /app/inbox to /app/inbox/all-inboxes (absolute path to avoid double inbox) */}
          <Route path="inbox" element={<Navigate to="/app/inbox/all-inboxes" replace />} />
          {/* Campaigns and campaign creation subpages */}
          <Route path="inbox/campaigns/*" element={<CampaignsPageRoutes />} />
          <Route path="inbox/campaigns/:id" element={<CampaignDetail />} />
          {/* Flattened App Inbox subpages */}
          <Route path="inbox/all-inboxes" element={<AllInboxes />} />
          <Route path="inbox/closed-conversations" element={<ClosedConversations />} />
          <Route path="inbox/direct-chats" element={<DirectChats />} />
          <Route path="inbox/team-chats" element={<TeamChats />} />
          {/* Fallback: default AppInbox page */}
          <Route path="inbox/*" element={<AppInbox />} />
          <Route path="meetings/*" element={<AppMeetings />} />
          <Route path="engage/*" element={<AppEngage />} />
          <Route path="contacts/*" element={<AppContacts />} />
          <Route path="contact-center/*" element={<AppContactCenter />} />
          <Route path="webinars/*" element={<AppWebinars />} />
          <Route path="analytics/*" element={<AppAnalytics />} />
          <Route path="settings/*" element={<AppSettings />} />
          <Route path="*" element={<AppHome />} />
        </Route>
      </Routes>
    </InboxFilterProvider>
  </CampaignProvider>
);

export default AppPage;