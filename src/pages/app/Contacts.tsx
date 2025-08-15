import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import AllContacts from "./contacts/AllContacts";
import ContactGroups from "./contacts/Groups";
import Segments from "./contacts/Segments";
import ContactSettings from "./contacts/Settings";

const AppContacts = () => (
  <Routes>
    <Route index element={<Navigate to="all" replace />} />
    <Route path="all" element={<AllContacts />} />
    <Route path="groups" element={<ContactGroups />} />
    <Route path="segments" element={<Segments />} />
    <Route path="settings" element={<ContactSettings />} />
  </Routes>
);

export default AppContacts;