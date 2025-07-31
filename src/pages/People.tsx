import { Routes, Route, Navigate } from "react-router-dom";
import Users from "./Users";

const People = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="users" replace />} />
      <Route path="users" element={<Users />} />
      {/* Future: add groups, roles, etc. */}
    </Routes>
  );
};

export default People;