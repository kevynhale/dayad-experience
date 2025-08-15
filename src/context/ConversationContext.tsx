import React, { createContext, useContext, useState, useEffect } from "react";
import { useUser } from "./UserContext";
import { useAccount } from "./AccountContext";
import { generateConversations } from "@/data/conversationModel";
import { ConversationListItem } from "@/components/ConversationLayout";

type ConversationContextType = {
  conversations: ConversationListItem[];
  setConversations: React.Dispatch<React.SetStateAction<ConversationListItem[]>>;
};

const ConversationContext = createContext<ConversationContextType | undefined>(undefined);

export function ConversationProvider({ children }: { children: React.ReactNode }) {
  const { currentUser } = useUser();
  const { data } = useAccount();

  const [conversations, setConversations] = useState<ConversationListItem[]>([]);

  // Generate conversations when user or account data changes.
  // This ensures the list is stable but updates when context changes.
  useEffect(() => {
    if (currentUser && data.inboxes) {
      setConversations(generateConversations(currentUser, data.inboxes));
    }
  }, [currentUser, data.inboxes]);

  return (
    <ConversationContext.Provider value={{ conversations, setConversations }}>
      {children}
    </ConversationContext.Provider>
  );
}

export function useConversations() {
  const context = useContext(ConversationContext);
  if (context === undefined) {
    throw new Error("useConversations must be used within a ConversationProvider");
  }
  return context;
}