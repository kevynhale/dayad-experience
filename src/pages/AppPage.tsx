import { Routes, Route, Navigate, useLocation } from "react-router-dom";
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
import React from "react";

const TOPBAR_HEIGHT = 46; // px, matches TopBar h-12

const AppPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <AppTopBar />
      <div className="flex flex-1 min-h-0">
        <AppSideNav />
        <div className="flex-1 min-h-0 flex">
          <Routes>
            <Route index element={<Navigate to="phone" replace />} />
            <Route path="phone/*" element={<Phone />} />
            <Route path="inbox" element={<AppInbox />} />
            <Route path="meetings" element={<AppMeetings />} />
            <Route path="engage" element={<AppEngage />} />
            <Route path="contacts" element={<AppContacts />} />
            <Route path="contact-center" element={<AppContactCenter />} />
            <Route path="webinars" element={<AppWebinars />} />
            <Route path="analytics" element={<AppAnalytics />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default AppPage;