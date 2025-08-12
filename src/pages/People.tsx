import { Routes, Route, Navigate } from "react-router-dom";
import Users from "./Users";
import RolesAndPermissions from "./RolesAndPermissions";
import UserProfile from "./UserProfile";
import UserGroups from "./UserGroups";
import UserGroupProfile from "./UserGroupProfile";
import AddUserWizard from "./AddUserWizard";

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
      <Route path="users/add" element={<AddUserWizard />} />
      <Route path="users/:id" element={<UserProfile />} />
      <Route path="groups" element={<UserGroups />} />
      <Route path="groups/:id" element={<UserGroupProfile />} />
      <Route path="roles/*" element={<RolesAndPermissions />} />
      {/* Future: add more routes as needed */}
    </Routes>
  );
};

export default People;