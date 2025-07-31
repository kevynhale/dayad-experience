import { Routes, Route, Navigate } from "react-router-dom";
import Users from "./Users";
import UserGroups from "./UserGroups";

type PeopleProps = {
  sideNavExpanded: boolean;
};

const People = ({ sideNavExpanded }: PeopleProps) => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="users" replace />} />
      <Route path="users" element={<Users sideNavExpanded={sideNavExpanded} />} />
      <Route path="groups" element={<UserGroups />} />
      {/* Future: add roles, etc. */}
    </Routes>
  );
};

export default People;