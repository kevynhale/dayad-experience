import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { SettingsTertiaryMenu } from "@/components/SettingsTertiaryMenu";
import SettingsTemplates from "./Settings/Templates";
import Phones from "./Settings/Phones";
import Meetings from "./Settings/Meetings";
import Rooms from "./Settings/Rooms";
import Engage from "./Settings/Engage";
import AccountSettings from "./Settings/Account";

const SettingsLayout = () => (
  <div className="flex h-full min-h-0">
    <SettingsTertiaryMenu />
    <div className="flex-1 min-w-0 h-full bg-white">
      <Outlet />
    </div>
  </div>
);

const Settings = () => (
  <Routes>
    <Route element={<SettingsLayout />}>
      <Route index element={<Navigate to="templates" replace />} />
      <Route path="templates" element={<SettingsTemplates />} />
      <Route path="phones" element={<Phones />} />
      <Route path="meetings" element={<Meetings />} />
      <Route path="rooms" element={<Rooms />} />
      <Route path="engage" element={<Engage />} />
      <Route path="account" element={<AccountSettings />} />
    </Route>
  </Routes>
);

export default Settings;