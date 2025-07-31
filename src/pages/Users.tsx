import React from "react";
import { UserTable } from "@/components/UserTable";

const USERS = [
  // ... (unchanged user data)
];

type UsersProps = {
  sideNavExpanded: boolean;
  openTablePanel?: boolean;
  setOpenTablePanel?: (open: boolean) => void;
  closeOtherPanels?: () => void;
};

export default function Users({
  sideNavExpanded,
  openTablePanel,
  setOpenTablePanel,
  closeOtherPanels,
}: UsersProps) {
  return (
    <UserTable
      users={USERS}
      sideNavExpanded={sideNavExpanded}
      openTablePanel={openTablePanel}
      setOpenTablePanel={setOpenTablePanel}
      closeOtherPanels={closeOtherPanels}
    />
  );
}