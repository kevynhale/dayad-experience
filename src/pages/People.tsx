import { Routes, Route, Navigate } from "react-router-dom";
import Users, { INITIAL_USERS, UserType } from "./Users";
import RolesAndPermissions from "./RolesAndPermissions";
import React, { useState } from "react";

type PeopleProps = {
  sideNavExpanded: boolean;
  onOpenTablePanel: (props: any) => void;
};

const INITIAL_ROLES = [
  { name: "Super admin" },
  { name: "Admin" },
  { name: "Member" },
  { name: "[Migrated] - Contact Center Access" },
  { name: "[Migrated] Pay invoices, View invoices, Configure billing" },
  { name: "[Migrated] - Supervisors" },
  { name: "[Migrated] View reports" },
  { name: "Customer Service" },
  { name: "Testing manager role" },
];

const People = ({ sideNavExpanded, onOpenTablePanel }: PeopleProps) => {
  const [users, setUsers] = useState<UserType[]>(INITIAL_USERS);
  const [roles] = useState(INITIAL_ROLES);

  return (
    <Routes>
      <Route path="/" element={<Navigate to="users" replace />} />
      <Route
        path="users"
        element={
          <Users
            sideNavExpanded={sideNavExpanded}
            onOpenTablePanel={onOpenTablePanel}
            users={users}
            setUsers={setUsers}
            roles={roles}
          />
        }
      />
      <Route path="roles/*" element={<RolesAndPermissions />} />
      {/* Future: add groups, etc. */}
    </Routes>
  );
};

export default People;