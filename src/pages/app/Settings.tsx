import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { SettingsTertiaryMenu } from "@/components/SettingsTertiaryMenu";
import CalendarSettings from "./settings/Calendar";

const SettingsLayout = () => (
  <div className="flex h-full min-h-0">
    <SettingsTertiaryMenu />
    <div className="flex-1 min-w-0 h-full bg-white">
      <Outlet />
    </div>
  </div>
);

const AppSettings = () => (
  <Routes>
    <Route element={<SettingsLayout />}>
      <Route index element={<Navigate to="calendar" replace />} />
      <Route path="calendar" element={<CalendarSettings />} />
    </Route>
  </Routes>
);

export default AppSettings;