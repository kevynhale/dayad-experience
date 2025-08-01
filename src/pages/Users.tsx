import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserTable } from "@/components/UserTable";
import { INITIAL_USERS, INITIAL_ROLES } from "@/data/initialModel";

export type UserType = typeof INITIAL_USERS[number];

export default function Users({
  sideNavExpanded,
  onOpenTablePanel,
}: {
  sideNavExpanded: boolean;
  onOpenTablePanel: (props: any) => void;
}) {
  const [users, setUsers] = useState<UserType[]>(INITIAL_USERS);
  const [roles] = useState<{ name: string }[]>(INITIAL_ROLES);
  const navigate = useNavigate();

  // Pass onRowClick to UserTable
  const handleRowClick = (user: UserType) => {
    navigate(`/people/users/${user.id}`);
  };

  return (
    <UserTable
      users={users}
      sideNavExpanded={sideNavExpanded}
      onOpenTablePanel={onOpenTablePanel}
      roles={roles}
      setUsers={setUsers}
      onRowClick={handleRowClick}
    />
  );
}