import { AppTopBar } from "@/components/AppTopBar";
import { AppSideNav } from "@/components/AppSideNav";
import { Outlet, Routes, Route, Navigate } from "react-router-dom";

const Placeholder = ({ label }: { label: string }) => (
  <div className="flex-1 p-8">
    <h1 className="text-3xl font-bold mb-4">{label}</h1>
    <p className="text-lg text-gray-600">This is the {label} page.</p>
  </div>
);

const AppLayout = () => (
  <div className="flex flex-col min-h-screen bg-white">
    <AppTopBar />
    <div className="flex flex-1 min-h-0">
      <AppSideNav />
      <Outlet />
    </div>
  </div>
);

const AppPage = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route index element={<Navigate to="phone" replace />} />
      <Route path="phone" element={<Placeholder label="Phone" />} />
      <Route path="inbox" element={<Placeholder label="Inbox" />} />
      <Route path="meetings" element={<Placeholder label="Meetings" />} />
      <Route path="engage" element={<Placeholder label="Engage" />} />
      <Route path="contacts" element={<Placeholder label="Contacts" />} />
      <Route path="contact-center" element={<Placeholder label="Contact Center" />} />
      <Route path="webinars" element={<Placeholder label="Webinars" />} />
      <Route path="analytics" element={<Placeholder label="Analytics" />} />
    </Route>
  </Routes>
);

export default AppPage;