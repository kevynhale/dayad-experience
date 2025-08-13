import { Routes, Route, Outlet } from "react-router-dom";

const AppHome = () => <div style={{ color: "green", fontWeight: "bold" }}>AppHome route matched!</div>;
const AppInbox = () => <div style={{ color: "red", fontWeight: "bold" }}>AppInbox route matched!</div>;

const AppLayout = () => (
  <div>
    <div style={{ background: "#eee", padding: 8 }}>AppLayout</div>
    <Outlet />
  </div>
);

const AppPage = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route index element={<AppHome />} />
      <Route path="inbox" element={<AppInbox />} />
      <Route path="*" element={<div>Not found</div>} />
    </Route>
  </Routes>
);

export default AppPage;