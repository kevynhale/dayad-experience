import { Routes, Route, Navigate } from "react-router-dom";
import Users from "./Users";

type PeopleProps = {
  sideNavExpanded: boolean;
  onOpenTablePanel: (props: any) => void;
  rightPanelOpen: boolean;
  onClosePanel: () => void;
};

const People = ({ sideNavExpanded, onOpenTablePanel, rightPanelOpen, onClosePanel }: PeopleProps) => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="users" replace />} />
      <Route
        path="users"
        element={
          <Users
            sideNavExpanded={sideNavExpanded}
            onOpenTablePanel={onOpenTablePanel}
            rightPanelOpen={rightPanelOpen}
            onClosePanel={onClosePanel}
          />
        }
      />
      {/* Future: add groups, roles, etc. */}
    </Routes>
  );
};

export default People;