import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";
import { useUser } from "./UserContext";
import { useAccount } from "./AccountContext";
import { generateConversations } from "@/data/conversationModel";
import { ConversationListItem, Message } from "@/components/ConversationLayout";
import { faker } from "@faker-js/faker";
import { showError } from "@/utils/toast";

type ConversationContextType = {
  conversations: ConversationListItem[];
  setConversations: React.Dispatch<React.SetStateAction<ConversationListItem[]>>;
};

const ConversationContext = createContext<ConversationContextType | undefined>(undefined);

const ENGINES_CONFIG = [
  { key: 'inbox', defaultInterval: 10000 },
  { key: 'calls', defaultInterval: 15000 },
  { key: 'user_status', defaultInterval: 2000 },
];

export function ConversationProvider({ children }: { children: React.ReactNode }) {
  const { currentUser } = useUser();
  const { data } = useAccount();
  const [conversations, setConversations] = useState<ConversationListItem[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Generate conversations when user or account data changes.
  useEffect(() => {
    if (currentUser && data.inboxes) {
      generateConversations(currentUser, data.inboxes)
        .then(setConversations)
        .catch(error => {
          console.error("Failed to generate conversations:", error);
          showError("Could not load conversations. Please try again.");
          setConversations([]); // Ensure it's an empty array on failure
        });
    }
  }, [currentUser, data.inboxes]);

  // Initialize localStorage on first load if it doesn't exist
  useEffect(() => {
    const savedStates = localStorage.getItem('demoEngineStates');
    if (!savedStates) {
      const initialState: Record<string, { enabled: boolean; interval: number }> = {};
      ENGINES_CONFIG.forEach(engine => {
        initialState[engine.key] = { enabled: true, interval: engine.defaultInterval };
      });
      localStorage.setItem('demoEngineStates', JSON.stringify(initialState));
    }
  }, []);

  // Inbox Engine Simulation
  const runInboxEngine = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    try {
      const savedStates = localStorage.getItem('demoEngineStates');
      if (savedStates) {
        const states = JSON.parse(savedStates);
        if (states.inbox && states.inbox.enabled) {
          intervalRef.current = setInterval(() => {
            setConversations(prev => {
              if (prev.length === 0) return prev;
              const openConversations = prev.filter(c => c.status === 'open');
              if (openConversations.length === 0) return prev;

              const randomIndex = Math.floor(Math.random() * openConversations.length);
              const targetConv = openConversations[randomIndex];
              
              const senderType = faker.helpers.arrayElement(['contact', 'user']);
              let newMessage: Message;
              let lastMessageFrom: 'contact' | 'user' | 'team';
              let lastMessageUser: string | undefined;

              if (senderType === 'user' && targetConv.assignedUser) {
                // Simulate a message from the assigned user
                newMessage = {
                  id: faker.string.uuid(),
                  text: faker.lorem.sentence(),
                  timestamp: new Date(),
                  sender: 'user',
                  type: 'outgoing',
                  userName: targetConv.assignedUser.name,
                  userAvatar: targetConv.assignedUser.avatar,
                };
                lastMessageFrom = targetConv.assignedUser.id === currentUser?.id ? 'user' : 'team';
                lastMessageUser = lastMessageFrom === 'user' ? 'You' : targetConv.assignedUser.name;
              } else {
                // Default to a message from the contact
                newMessage = {
                  id: faker.string.uuid(),
                  text: faker.lorem.sentence(),
                  timestamp: new Date(),
                  sender: 'contact',
                  type: 'incoming',
                };
                lastMessageFrom = 'contact';
                lastMessageUser = undefined;
              }

              return prev.map(conv => 
                conv.id === targetConv.id 
                  ? { 
                      ...conv, 
                      messages: [...conv.messages, newMessage],
                      lastMessage: newMessage.text,
                      lastTime: newMessage.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                      date: newMessage.timestamp, // Update the main date for sorting
                      lastMessageFrom: lastMessageFrom,
                      lastMessageUser: lastMessageUser,
                      unread: lastMessageFrom === 'contact', // Only mark as unread if contact sent it
                    } 
                  : conv
              );
            });
          }, states.inbox.interval || 10000);
        }
      }
    } catch (error) {
      console.error("Failed to run inbox engine:", error);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
  }, [setConversations, currentUser]);

  useEffect(() => {
    runInboxEngine();

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'demoEngineStates') {
        runInboxEngine();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [runInboxEngine]);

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