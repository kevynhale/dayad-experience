import React from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { AppSettingsInspectorPanel } from "@/components/AppSettingsInspectorPanel";
import CalendarSettings from "./settings/Calendar";
import AppearanceSettings from "./settings/Appearance";
import ScheduleSettings from "./settings/Schedule";
import KeyboardShortcutsSettings from "./settings/KeyboardShortcuts";
import LanguageSettings from "./settings/Language";
import InboxSettings from "./settings/Inbox";
import MeetingsSettings from "./settings/Meetings";
import AnalyticsSettings from "./settings/Analytics";
import PhoneSettings from "./settings/Phone";

const SettingsLayout = () => (
  <div className="flex h-full min-h-0 w-full bg-white">
    <AppSettingsInspectorPanel />
    <div className="flex-1 min-w-0">
      <Outlet />
    </div>
  </div>
);

export default function AppSettings() {
  return (
    <Routes>
      <Route element={<SettingsLayout />}>
        <Route index element={<Navigate to="calendar" replace />} />
        <Route path="calendar" element={<CalendarSettings />} />
        <Route path="appearance" element={<AppearanceSettings />} />
        <Route path="schedule" element={<ScheduleSettings />} />
        <Route path="keyboard-shortcuts" element={<KeyboardShortcutsSettings />} />
        <Route path="language" element={<LanguageSettings />} />
        <Route path="inbox" element={<InboxSettings />} />
        <Route path="meetings" element={<MeetingsSettings />} />
        <Route path="analytics" element={<AnalyticsSettings />} />
        <Route path="phone" element={<PhoneSettings />} />
      </Route>
    </Routes>
  );
}