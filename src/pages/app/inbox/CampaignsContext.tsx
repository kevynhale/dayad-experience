import React, { useState, createContext, useContext } from "react";

// --- Initial campaigns data ---
const INITIAL_CAMPAIGNS = [
  {
    id: "1",
    title: "New Campaign 6/27/2025",
    message: "kk",
    date: new Date("2025-06-27T12:03:00-06:00"),
    status: "Draft",
    from: "+14387006367",
  },
  {
    id: "2",
    title: "Sandeep Campaign 2025-04-02",
    message: "test 1",
    date: new Date("2025-04-02T07:47:00-06:00"),
    status: "Draft",
    from: "+14387006367",
  },
  {
    id: "3",
    title: "Campaign from recipients",
    message: "Testing once more",
    date: new Date("2025-03-12T12:05:00-06:00"),
    status: "Sent",
    from: "+14387006367",
  },
  {
    id: "4",
    title: "New Campaign 3/12/2025",
    message: "Hello",
    date: new Date("2025-03-12T12:05:00-06:00"),
    status: "Sent",
    from: "+14387006367",
  },
  {
    id: "5",
    title: "Paused Campaign",
    message: "Paused message",
    date: new Date("2025-02-10T10:00:00-06:00"),
    status: "Paused",
    from: "+14387006367",
  },
  {
    id: "6",
    title: "Scheduled Campaign",
    message: "Scheduled message",
    date: new Date("2025-02-15T10:00:00-06:00"),
    status: "Scheduled",
    from: "+14387006367",
  },
  {
    id: "7",
    title: "Sending Campaign",
    message: "Sending message",
    date: new Date("2025-02-16T10:00:00-06:00"),
    status: "Sending",
    from: "+14387006367",
  },
  {
    id: "8",
    title: "Canceled Campaign",
    message: "Canceled message",
    date: new Date("2025-02-17T10:00:00-06:00"),
    status: "Canceled",
    from: "+14387006367",
  },
];

export type Campaign = typeof INITIAL_CAMPAIGNS[number] & { justCreated?: boolean };

type CampaignsContextType = {
  campaigns: Campaign[];
  setCampaigns: React.Dispatch<React.SetStateAction<Campaign[]>>;
};

const CampaignsContext = createContext<CampaignsContextType | undefined>(undefined);

export function CampaignsProvider({ children }: { children: React.ReactNode }) {
  const [campaigns, setCampaigns] = useState<Campaign[]>(INITIAL_CAMPAIGNS);
  return (
    <CampaignsContext.Provider value={{ campaigns, setCampaigns }}>
      {children}
    </CampaignsContext.Provider>
  );
}

export function useCampaigns() {
  const ctx = useContext(CampaignsContext);
  if (!ctx) throw new Error("useCampaigns must be used within CampaignsProvider");
  return ctx;
}