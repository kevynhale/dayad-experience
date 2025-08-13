import { Routes, Route, Outlet, useLocation } from "react-router-dom";
import AppInbox from "./app/Inbox";
import AppMeetings from "./app/Meetings";
import AppEngage from "./app/Engage";
import AppContacts from "./app/Contacts";
import AppContactCenter from "./app/ContactCenter";
import AppWebinars from "./app/Webinars";
import AppAnalytics from "./app/Analytics";
import { AppTopBar } from "@/components/AppTopBar";
import { AppSideNav } from "@/components/AppSideNav";

const AppHome = () => {
  const location = useLocation();
  return (
    <div className="flex-1 p-8">
      <h1 className="text-4xl font-bold mb-4">Phone</h1>
      <p className="text-lg text-gray-600">This is the Phone page under the App section. Here you can manage your phone system features.</p>
      <div className="mt-4 text-xs text-gray-400">Current path: {location.pathname}</div>
    </div>
  );
};

const AppLayout = () => (
  <div className="flex flex-col min-h-screen bg-white">
    <AppTopBar />
    <div className="flex flex-1 min-h-0">
      <AppSideNav />
      <div className="flex-1 min-h-0">
        <Outlet />
      </div>
    </div>
  </div>
);

const AppPage = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route index element={<AppHome />} />
      <Route path="/app/inbox" element={<AppInbox />} />
      <Route path="/app/meetings" element={<AppMeetings />} />
      <Route path="engage" element={<AppEngage />} />
      <Route path="contacts" element={<AppContacts />} />
      <Route path="contact-center" element={<AppContactCenter />} />
      <Route path="webinars" element={<AppWebinars />} />
      <Route path="analytics" element={<AppAnalytics />} />
      <Route path="*" element={<AppHome />} />
    </Route>
  </Routes>
);

export default AppPage;