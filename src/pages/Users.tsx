import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserTable } from "@/components/UserTable";
import { useAccount } from "@/context/AccountContext";
import { AddUserModal } from "@/components/AddUserModal";

export type UserType = ReturnType<typeof useAccount>["data"]["users"][number];

export default function Users({
  sideNavExpanded,
  onOpenTablePanel,
}: {
  sideNavExpanded: boolean;
  onOpenTablePanel: (props: any) => void;
}) {
  const { data } = useAccount();
  const [users, setUsers] = useState<UserType[]>(data.users);
  const roles = data.roles;
  const groups = data.userGroups;
  const navigate = useNavigate();

  // Add user modal state
  const [addUserOpen, setAddUserOpen] = useState(false);

  // Pass onRowClick to UserTable
  const handleRowClick = (user: UserType) => {
    navigate(`/people/users/${user.id}`);
  };

  // If account changes, update users state
  React.useEffect(() => {
    setUsers(data.users);
  }, [data.users]);

  return (
    <>
      <UserTable
        users={users}
        sideNavExpanded={sideNavExpanded}
        onOpenTablePanel={onOpenTablePanel}
        roles={roles}
        setUsers={setUsers}
        onRowClick={handleRowClick}
        groups={groups}
        onAddUser={() => setAddUserOpen(true)}
      />
      <AddUserModal open={addUserOpen} onClose={() => setAddUserOpen(false)} />
    </>
  );
}