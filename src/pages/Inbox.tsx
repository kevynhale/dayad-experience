import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { InboxTertiaryMenu } from "@/components/InboxTertiaryMenu";
import Inboxes from "./Inbox/Inboxes";
import InboxDetail from "./Inbox/InboxDetail";
import EngageSettings from "./Inbox/EngageSettings";
import ChatAssistants from "./Inbox/ChatAssistants";

const InboxLayout = () => (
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
      <InboxTertiaryMenu />
    </div>
    <div className="flex-1 min-w-0 h-full bg-white" style={{ overflow: "auto" }}>
      <Outlet />
    </div>
  </div>
);

const Inbox = () => (
  <Routes>
    <Route element={<InboxLayout />}>
      <Route index element={<Navigate to="inboxes" replace />} />
      <Route path="inboxes" element={<Inboxes />} />
      <Route path="inboxes/:id" element={<InboxDetail />} />
      <Route path="engage-settings" element={<EngageSettings />} />
      <Route path="chat-assistants" element={<ChatAssistants />} />
    </Route>
  </Routes>
);

export default Inbox;