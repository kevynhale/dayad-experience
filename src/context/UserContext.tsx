import React, { createContext, useContext, useMemo } from "react";
import { useAccount } from "./AccountContext";
import { UserType } from "@/data/initialModel";

// For consistency, let's make the current user the first one in the list.
// The data generation logic will ensure this user has the necessary data.
const CURRENT_USER_ID = 1;

type UserContextType = {
  currentUser: UserType | null;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const { data } = useAccount();

  const currentUser = useMemo(() => {
    if (!data || !data.users) return null;
    // Find a specific user to be our "current user"
    const user = data.users.find(u => u.id === CURRENT_USER_ID);
    return user || data.users[0] || null; // Fallback to first user
  }, [data]);

  return (
    <UserContext.Provider value={{ currentUser }}>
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