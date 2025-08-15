import React, { createContext, useContext, useState, useCallback } from "react";
import { useUser } from "./UserContext";

type InboxFilterContextType = {
  status: string;
  setStatus: (status: string) => void;
  team: string[];
  setTeam: (team: string[]) => void;
  inbox: string[];
  setInbox: (inbox: string[]) => void;
  resetFilters: () => void;
  setMyUnreadsFilter: () => void;
};

const InboxFilterContext = createContext<InboxFilterContextType | undefined>(undefined);

export function InboxFilterProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState("all");
  const [team, setTeam] = useState<string[]>([]);
  const [inbox, setInbox] = useState<string[]>([]);
  const { currentUser } = useUser();

  const resetFilters = useCallback(() => {
    setStatus("all");
    setTeam([]);
    setInbox([]);
  }, []);

  const setMyUnreadsFilter = useCallback(() => {
    setStatus("unread");
    if (currentUser) {
      setTeam([currentUser.id.toString()]);
    } else {
      setTeam([]);
    }
    setInbox([]);
  }, [currentUser]);

  return (
    <InboxFilterContext.Provider
      value={{
        status,
        setStatus,
        team,
        setTeam,
        inbox,
        setInbox,
        resetFilters,
        setMyUnreadsFilter,
      }}
    >
      {children}
    </InboxFilterContext.Provider>
  );
}

export function useInboxFilter() {
  const context = useContext(InboxFilterContext);
  if (context === undefined) {
    throw new Error("useInboxFilter must be used within an InboxFilterProvider");
  }
  return context;
}