import { Routes, Route, Navigate } from "react-router-dom";
import Users from "./Users";
import RolesAndPermissions from "./RolesAndPermissions";
import UserProfile from "./UserProfile";
import UserGroups from "./UserGroups";
import UserGroupProfile from "./UserGroupProfile";

type PeopleProps = {
  sideNavExpanded: boolean;
  onOpenTablePanel: (props: any) => void;
};

const People = ({ sideNavExpanded, onOpenTablePanel }: PeopleProps) => {
  return (
    <Routes>
      <Route path="/admin/people" element={<Navigate to="/admin/people/users" replace />} />
      <Route
        path="/admin/people/users"
        element={
          <Users
            sideNavExpanded={sideNavExpanded}
            onOpenTablePanel={onOpenTablePanel}
          />
        }
      />
      <Route path="/admin/people/users/:id" element={<UserProfile />} />
      <Route path="/admin/people/groups" element={<UserGroups />} />
      <Route path="/admin/people/groups/:id" element={<UserGroupProfile />} />
      <Route path="/admin/people/roles/*" element={<RolesAndPermissions />} />
      {/* Future: add more routes as needed */}
    </Routes>
  );
};

export default People;