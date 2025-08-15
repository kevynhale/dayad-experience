import { Routes, Route, Navigate, Outlet, useParams } from "react-router-dom";
import { InboxTertiaryMenu } from "@/components/InboxTertiaryMenu";
import Inboxes from "./Inbox/Inboxes";
import InboxDetail from "./Inbox/InboxDetail";
import EngageSettings from "./Inbox/EngageSettings";
import ChatAssistants from "./Inbox/ChatAssistants";
import React, { useState } from "react";
import { useAccount } from "@/context/AccountContext";
import CampaignsPageRoutes from "./app/inbox/Campaigns";
import { CampaignProvider, useCampaigns } from "@/context/CampaignContext";
import { EngageSettingsProvider } from "@/context/EngageSettingsContext";

// Shared stateful layout for inboxes and detail
const InboxLayout = () => {
  const { data } = useAccount();
  // Use inboxes from the account context
  const [inboxes, setInboxes] = useState(data.inboxes || []);
  const { campaigns, setCampaigns } = useCampaigns();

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
  <CampaignProvider>
    <EngageSettingsProvider>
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
    </EngageSettingsProvider>
  </CampaignProvider>
);

export default Inbox;