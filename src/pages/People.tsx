import { Routes, Route, Navigate } from "react-router-dom";
import Users from "./Users";

type PeopleProps = {
  sideNavExpanded: boolean;
};

const People = ({ sideNavExpanded }: PeopleProps) => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="users" replace />} />
      <Route path="users" element={<Users sideNavExpanded={sideNavExpanded} />} />
      {/* Future: add groups, roles, etc. */}
    </Routes>
  );
};

export default People;