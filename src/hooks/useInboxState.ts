import { useOutletContext } from "react-router-dom";

export function useInboxState() {
  return useOutletContext<{ 
    inboxes: any[]; 
    setInboxes: React.Dispatch<React.SetStateAction<any[]>>;
    campaigns: any[];
    setCampaigns: React.Dispatch<React.SetStateAction<any[]>>;
  }>();
}