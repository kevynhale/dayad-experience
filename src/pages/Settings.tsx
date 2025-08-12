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
      <Route index element={<Navigate to="/admin/settings/templates" replace />} />
      <Route path="/admin/settings/templates" element={<SettingsTemplates />} />
      <Route path="/admin/settings/phones" element={<Phones />} />
      <Route path="/admin/settings/meetings" element={<Meetings />} />
      <Route path="/admin/settings/rooms" element={<Rooms />} />
      <Route path="/admin/settings/engage" element={<Engage />} />
      <Route path="/admin/settings/account" element={<AccountSettings />} />
    </Route>
  </Routes>
);

export default Settings;