import { Routes, Route, Outlet } from "react-router-dom";

const AppHome = () => (
  <div>
    <h1>Phone (AppHome)</h1>
  </div>
);

const AppInbox = () => (
  <div>
    <h1>Inbox Center</h1>
  </div>
);

const AppLayout = () => (
  <div>
    <Outlet />
  </div>
);

const AppPage = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route index element={<AppHome />} />
      <Route path="inbox" element={<AppInbox />} />
    </Route>
  </Routes>
);

export default AppPage;