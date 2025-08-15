import { Routes, Route, Navigate, Outlet, useParams } from "react-router-dom";
import { InboxTertiaryMenu } from "@/components/InboxTertiaryMenu";
import Inboxes from "./Inbox/Inboxes";
import InboxDetail from "./Inbox/InboxDetail";
import EngageSettings from "./Inbox/EngageSettings";
import ChatAssistants from "./Inbox/ChatAssistants";
import React, { useState } from "react";
import { useAccount } from "@/context/AccountContext";
import CampaignsPageRoutes from "./app/inbox/Campaigns";

// --- Initial campaigns data ---
const initialCampaigns = [
    {
      id: "1",
      title: "New Campaign 6/27/2025",
      message: "kk",
      date: new Date("2025-06-27T12:03:00-06:00"),
      status: "Draft",
      from: "+14387006367",
      currentStep: "message",
      saved: true,
    },
    {
      id: "2",
      title: "Sandeep Campaign 2025-04-02",
      message: "test 1",
      date: new Date("2025-04-02T07:47:00-06:00"),
      status: "Draft",
      from: "+14387006367",
      currentStep: "message",
      saved: true,
    },
    {
      id: "3",
      title: "Campaign from recipients",
      message: "Testing once more",
      date: new Date("2025-03-12T12:05:00-06:00"),
      status: "Sent",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
    },
    {
      id: "4",
      title: "New Campaign 3/12/2025",
      message: "Hello",
      date: new Date("2025-03-12T12:05:00-06:00"),
      status: "Sent",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
    },
    {
      id: "5",
      title: "Paused Campaign",
      message: "Paused message",
      date: new Date("2025-02-10T10:00:00-06:00"),
      status: "Paused",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
    },
    {
      id: "6",
      title: "Scheduled Campaign",
      message: "Scheduled message",
      date: new Date("2025-02-15T10:00:00-06:00"),
      status: "Scheduled",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
    },
    {
      id: "7",
      title: "Sending Campaign",
      message: "Sending message",
      date: new Date("2025-02-16T10:00:00-06:00"),
      status: "Sending",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
    },
    {
      id: "8",
      title: "Canceled Campaign",
      message: "Canceled message",
      date: new Date("2025-02-17T10:00:00-06:00"),
      status: "Canceled",
      from: "+14387006367",
      currentStep: "review",
      saved: true,
    },
  ];

// Shared stateful layout for inboxes and detail
const InboxLayout = () => {
  const { data } = useAccount();
  // Use inboxes from the account context
  const [inboxes, setInboxes] = useState(data.inboxes || []);
  const [campaigns, setCampaigns] = useState(initialCampaigns);

  // Update inboxes if account data changes
  React.useEffect(() => {
    setInboxes(data.inboxes || []);
  }, [data.inboxes]);

  return (
    <div className="flex h-full min-h-0">
      <InboxTertiaryMenu />
      <div className="flex-1 min-w-0 h-full bg-white" style={{ overflow: "auto" }}>
        {/* Pass inboxes and setInboxes to all children via context or props */}
        <Outlet context={{ inboxes, setInboxes, campaigns, setCampaigns }} />
      </div>
    </div>
  );
};

// Custom hooks for child pages to access inboxes state
import { useOutletContext } from "react-router-dom";
export function useInboxState() {
  return useOutletContext<{ 
    inboxes: any[]; 
    setInboxes: React.Dispatch<React.SetStateAction<any[]>>;
    campaigns: any[];
    setCampaigns: React.Dispatch<React.SetStateAction<any[]>>;
  }>();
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