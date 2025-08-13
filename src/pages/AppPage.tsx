import { AppTopBar } from "@/components/AppTopBar";
import { AppSideNav } from "@/components/AppSideNav";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import PhoneTab from "./app/PhoneTab";
import InboxTab from "./app/InboxTab";
import MeetingsTab from "./app/MeetingsTab";
import EngageTab from "./app/EngageTab";
import ContactsTab from "./app/ContactsTab";
import ContactCenterTab from "./app/ContactCenterTab";
import WebinarsTab from "./app/WebinarsTab";
import AnalyticsTab from "./app/AnalyticsTab";

const AppPage = () => {
  const location = useLocation();
  // Default to /app/phone if at /app or /app/
  if (location.pathname === "/app" || location.pathname === "/app/") {
    return <Navigate to="/app/phone" replace />;
  }
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <AppTopBar />
      <div className="flex flex-1 min-h-0">
        <AppSideNav />
        <div className="flex-1 p-8">
          <Routes>
            <Route path="phone" element={<PhoneTab />} />
            <Route path="inbox" element={<InboxTab />} />
            <Route path="meetings" element={<MeetingsTab />} />
            <Route path="engage" element={<EngageTab />} />
            <Route path="contacts" element={<ContactsTab />} />
            <Route path="contact-center" element={<ContactCenterTab />} />
            <Route path="webinars" element={<WebinarsTab />} />
            <Route path="analytics" element={<AnalyticsTab />} />
            {/* fallback */}
            <Route path="*" element={<div className="text-gray-500 text-lg">Not found</div>} />
          </Routes>
        </div>
      </div>
    </div>
  );
};
export default AppPage;