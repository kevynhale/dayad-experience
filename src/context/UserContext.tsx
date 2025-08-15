import React, { createContext, useContext, useMemo, useState, useEffect } from "react";
import { useAccount } from "./AccountContext";
import { UserType } from "@/data/initialModel";

const INITIAL_USER_ID = 1;

type UserContextType = {
  currentUser: UserType | null;
  switchUser: (userId: number) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const { data } = useAccount();
  const [currentUserId, setCurrentUserId] = useState(INITIAL_USER_ID);

  const currentUser = useMemo(() => {
    if (!data || !data.users) return null;
    const user = data.users.find(u => u.id === currentUserId);
    return user || data.users[0] || null; // Fallback to first user
  }, [data, currentUserId]);

  // When account data changes (e.g., reset or region switch), reset the current user to the default
  useEffect(() => {
    setCurrentUserId(INITIAL_USER_ID);
  }, [data]);

  const switchUser = (userId: number) => {
    setCurrentUserId(userId);
  };

  return (
    <UserContext.Provider value={{ currentUser, switchUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}