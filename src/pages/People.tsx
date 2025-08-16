import { Routes, Route, Navigate, useOutletContext } from "react-router-dom";
import Users from "./Users";
import RolesAndPermissions from "./RolesAndPermissions";
import UserProfile from "./UserProfile";
import UserGroups from "./UserGroups";
import UserGroupProfile from "./UserGroupProfile";
import Contacts from "./Contacts";
import CreateContact from "./CreateContact";
import ImportContacts from "./ImportContacts";
import ContactGroups from "./ContactGroups";
import CustomFields from "./CustomFields";
import ContactGroupDetail from "./ContactGroupDetail";

type PeopleContext = {
  sideNavExpanded: boolean;
  onOpenTablePanel: (props: any) => void;
};

const People = () => {
  const { sideNavExpanded, onOpenTablePanel } = useOutletContext<PeopleContext>();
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
      <Route path="groups" element={<UserGroups />} />
      <Route path="groups/:id" element={<UserGroupProfile />} />
      <Route path="roles/*" element={<RolesAndPermissions />} />
      <Route path="contacts" element={<Contacts />} />
      <Route path="contacts/new" element={<CreateContact />} />
      <Route path="contacts/import" element={<ImportContacts />} />
      <Route path="contact-groups" element={<ContactGroups />} />
      <Route path="contact-groups/:groupId" element={<ContactGroupDetail />} />
      <Route path="custom-fields" element={<CustomFields />} />
    </Routes>
  );
};

export default People;