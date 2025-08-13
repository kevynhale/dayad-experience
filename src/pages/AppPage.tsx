import { useLocation } from "react-router-dom";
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

const AppHome = () => (
  <div className="flex-1 p-8">
    <h1 className="text-4xl font-bold mb-4">Phone</h1>
    <p className="text-lg text-gray-600">This is the Phone page under the App section. Here you can manage your phone system features.</p>
  </div>
);

function getAppPageComponent(pathname: string) {
  // Remove trailing slash for consistency
  const path = pathname.replace(/\/$/, "");
  if (path === "/app" || path === "/app/phone") return <Phone />;
  if (path.startsWith("/app/phone/")) return <Phone />;
  if (path === "/app/inbox") return <AppInbox />;
  if (path === "/app/meetings") return <AppMeetings />;
  if (path === "/app/engage") return <AppEngage />;
  if (path === "/app/contacts") return <AppContacts />;
  if (path === "/app/contact-center") return <AppContactCenter />;
  if (path === "/app/webinars") return <AppWebinars />;
  if (path === "/app/analytics") return <AppAnalytics />;
  // fallback
  return <AppHome />;
}

const AppPage = () => {
  const location = useLocation();
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <AppTopBar />
      <div className="flex flex-1 min-h-0">
        <AppSideNav />
        {/* Inspector panel immediately to the right of nav */}
        <div
          className="h-full"
          style={{
            width: "100%",
            maxWidth: 270,
            minWidth: 0,
            flexShrink: 0,
          }}
        >
          <AppInspectorPanel tab="phone" />
        </div>
        {/* Main content fills the rest */}
        <div className="flex-1 min-h-0 flex">
          <div className="flex-1 min-h-0">
            {getAppPageComponent(location.pathname)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppPage;