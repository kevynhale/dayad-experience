import { Routes, Route, Navigate } from "react-router-dom";
import Users from "./Users";

type PeopleProps = {
  sideNavExpanded: boolean;
  onOpenTablePanel: (props: any) => void;
  setTablePanelProps: (props: any) => void;
  openTablePanel: () => void;
  closeTablePanel: () => void;
  tablePanelOpen: boolean;
  tablePanelProps: any;
};

const People = ({
  sideNavExpanded,
  onOpenTablePanel,
  setTablePanelProps,
  openTablePanel,
  closeTablePanel,
  tablePanelOpen,
  tablePanelProps,
}: PeopleProps) => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="users" replace />} />
      <Route
        path="users"
        element={
          <Users
            sideNavExpanded={sideNavExpanded}
            onOpenTablePanel={onOpenTablePanel}
            setTablePanelProps={setTablePanelProps}
            openTablePanel={openTablePanel}
            closeTablePanel={closeTablePanel}
            tablePanelOpen={tablePanelOpen}
            tablePanelProps={tablePanelProps}
          />
        }
      />
      {/* Future: add groups, roles, etc. */}
    </Routes>
  );
};

export default People;