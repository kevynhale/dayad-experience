import { Routes, Route, Navigate } from "react-router-dom";
import Users from "./Users";

type PeopleProps = {
  sideNavExpanded: boolean;
  openTablePanel?: boolean;
  setOpenTablePanel?: (open: boolean) => void;
  closeOtherPanels?: () => void;
};

const People = ({
  sideNavExpanded,
  openTablePanel,
  setOpenTablePanel,
  closeOtherPanels,
}: PeopleProps) => {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="users" replace />}
      />
      <Route
        path="users"
        element={
          <Users
            sideNavExpanded={sideNavExpanded}
            openTablePanel={openTablePanel}
            setOpenTablePanel={setOpenTablePanel}
            closeOtherPanels={closeOtherPanels}
          />
        }
      />
      {/* Future: add groups, roles, etc. */}
    </Routes>
  );
};

export default People;