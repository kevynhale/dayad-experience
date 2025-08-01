import { Routes, Route, Navigate } from "react-router-dom";
import Users from "./Users";
import RolesAndPermissions from "./RolesAndPermissions";
import UserProfile from "./UserProfile";

type PeopleProps = {
  sideNavExpanded: boolean;
  onOpenTablePanel: (props: any) => void;
};

const People = ({ sideNavExpanded, onOpenTablePanel }: PeopleProps) => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="users" replace />} />
      <Route
        path="users"
        element={
          <Users
            sideNavExpanded={sideNavExpanded}
            onOpenTablePanel={onOpenTablePanel}
          />
        }
      />
      <Route path="users/:id" element={<UserProfile />} />
      <Route path="roles/*" element={<RolesAndPermissions />} />
      {/* Future: add groups, etc. */}
    </Routes>
  );
};

export default People;