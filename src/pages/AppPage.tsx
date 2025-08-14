import { Routes, Route } from "react-router-dom";
import AppLayout from "./app/AppLayout";

const AppPage = () => {
  return (
    <Routes>
      <Route path="/*" element={<AppLayout />} />
    </Routes>
  );
};

export default AppPage;