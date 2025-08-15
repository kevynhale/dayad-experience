import React, { createContext, useContext, useState, useEffect } from "react";
import { useUser } from "./UserContext";
import { useAccount } from "./AccountContext";
import { generateConversations } from "@/data/conversationModel";
import { ConversationListItem, Message } from "@/components/ConversationLayout";
import { faker } from "@faker-js/faker";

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
  useEffect(() => {
    if (currentUser && data.inboxes) {
      setConversations(generateConversations(currentUser, data.inboxes));
    }
  }, [currentUser, data.inboxes]);

  // Inbox Engine Simulation
  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null;

    const runInboxEngine = () => {
      try {
        const savedStates = localStorage.getItem('demoEngineStates');
        if (savedStates) {
          const states = JSON.parse(savedStates);
          if (states.inbox && states.inbox.enabled) {
            if (intervalId) clearInterval(intervalId); // Clear previous interval
            intervalId = setInterval(() => {
              setConversations(prev => {
                if (prev.length === 0) return prev;
                const openConversations = prev.filter(c => c.status === 'open');
                if (openConversations.length === 0) return prev;

                const randomIndex = Math.floor(Math.random() * openConversations.length);
                const targetConv = openConversations[randomIndex];
                
                const newMessage: Message = {
                  id: faker.string.uuid(),
                  text: faker.lorem.sentence(),
                  timestamp: new Date(),
                  sender: 'contact',
                  type: 'incoming',
                };

                return prev.map(conv => 
                  conv.id === targetConv.id 
                    ? { 
                        ...conv, 
                        messages: [...conv.messages, newMessage],
                        lastMessage: newMessage.text,
                        lastTime: newMessage.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        lastMessageFrom: 'contact',
                        unread: true,
                      } 
                    : conv
                );
              });
            }, states.inbox.interval || 5000);
          } else {
            if (intervalId) clearInterval(intervalId);
          }
        }
      } catch (error) {
        console.error("Failed to run inbox engine:", error);
        if (intervalId) clearInterval(intervalId);
      }
    };

    runInboxEngine(); // Run on mount

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'demoEngineStates') {
        runInboxEngine();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      if (intervalId) clearInterval(intervalId);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [setConversations]);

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