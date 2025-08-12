import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { InboxTertiaryMenu } from "@/components/InboxTertiaryMenu";
import Inboxes from "./Inbox/Inboxes";
import InboxDetail from "./Inbox/InboxDetail";
import EngageSettings from "./Inbox/EngageSettings";
import ChatAssistants from "./Inbox/ChatAssistants";

const InboxLayout = () => (
  <div className="flex h-full min-h-0">
    <InboxTertiaryMenu />
    <div className="flex-1 min-w-0 h-full bg-white">
      <Outlet />
    </div>
  </div>
);

const Inbox = () => (
  <Routes>
    <Route element={<InboxLayout />}>
      <Route index element={<Navigate to="/admin/inbox/inboxes" replace />} />
      <Route path="/admin/inbox/inboxes" element={<Inboxes />} />
      <Route path="/admin/inbox/inboxes/:id" element={<InboxDetail />} />
      <Route path="/admin/inbox/engage-settings" element={<EngageSettings />} />
      <Route path="/admin/inbox/chat-assistants" element={<ChatAssistants />} />
    </Route>
  </Routes>
);

export default Inbox;