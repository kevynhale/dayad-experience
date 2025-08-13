import React from "react";
import { Routes, Route, Outlet } from "react-router-dom";

const AppHome = () => <div>AppHome</div>;
const AppInbox = () => <div>AppInbox</div>;

const AppLayout = () => <Outlet />;

const AppPage = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route index element={<AppHome />} />
      <Route path="inbox" element={<AppInbox />} />
    </Route>
  </Routes>
);

export default AppPage;