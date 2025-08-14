import { Routes, Route, Navigate, Outlet, useParams } from "react-router-dom";
import { InboxInspectorPanel } from "@/components/InboxInspectorPanel";
import Inboxes from "./Inbox/Inboxes";
import InboxDetail from "./Inbox/InboxDetail";
import EngageSettings from "./Inbox/EngageSettings";
import ChatAssistants from "./Inbox/ChatAssistants";
import React, { useState } from "react";
import { INBOXES as INITIAL_INBOXES } from "@/components/InboxTable";

// Shared stateful layout for inboxes and detail
const InboxLayout = () => {
  // Shared inboxes state for all inbox pages
  const [inboxes, setInboxes] = useState(() =>
    INITIAL_INBOXES.map(i => ({ ...i, team: i.team.map(t => ({ ...t })) }))
  );

  return (
    <div className="flex h-full min-h-0">
      <div
        className="h-full"
        style={{
          position: "sticky",
          top: 0,
          alignSelf: "flex-start",
          zIndex: 20,
          minWidth: 220,
          maxWidth: 320,
        }}
      >
        <InboxInspectorPanel />
      </div>
      <div className="flex-1 min-w-0 h-full bg-white" style={{ overflow: "auto" }}>
        {/* Pass inboxes and setInboxes to all children via context or props */}
        <Outlet context={{ inboxes, setInboxes }} />
      </div>
    </div>
  );
};

// Custom hooks for child pages to access inboxes state
import { useOutletContext } from "react-router-dom";
export function useInboxState() {
  return useOutletContext<{ inboxes: any[]; setInboxes: React.Dispatch<React.SetStateAction<any[]>> }>();
}

const Inbox = () => (
  <Routes>
    <Route element={<InboxLayout />}>
      <Route
        index
        element={<Navigate to="inboxes" replace />}
      />
      <Route
        path="inboxes"
        element={<Inboxes />}
      />
      <Route
        path="inboxes/:id"
        element={<InboxDetail />}
      />
      <Route path="engage-settings" element={<EngageSettings />} />
      <Route path="chat-assistants" element={<ChatAssistants />} />
    </Route>
  </Routes>
);

export default Inbox;