import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";
import { useUser } from "./UserContext";
import { useAccount } from "./AccountContext";
import { generateConversations } from "@/data/conversationModel";
import { generateNextMessageWithAI } from "@/utils/ai";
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
  const { data, currentAccount } = useAccount();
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
          intervalRef.current = setInterval(async () => {
            const aiSettingsString = sessionStorage.getItem('aiSettings');
            let aiSettings = null;
            if (aiSettingsString) {
              try {
                const parsed = JSON.parse(aiSettingsString);
                if (parsed.key && parsed.url && parsed.model) {
                  aiSettings = { apiKey: parsed.key, apiUrl: parsed.url, modelName: parsed.model };
                }
              } catch (e) {
                console.error("Could not parse AI settings for conversation generation.");
              }
            }

            setConversations(prev => {
              if (prev.length === 0) return prev;
              const openConversations = prev.filter(c => c.status === 'open');
              if (openConversations.length === 0) return prev;

              const randomIndex = Math.floor(Math.random() * openConversations.length);
              const targetConv = openConversations[randomIndex];
              
              const lastMessage = targetConv.messages[targetConv.messages.length - 1];
              const senderType = lastMessage.sender === 'contact' ? 'user' : 'contact';

              const generateAndApplyNewMessage = async () => {
                let newText = faker.lorem.sentence();
                if (aiSettings) {
                  try {
                    const inbox = data.inboxes.find(i => i.id === targetConv.inboxId);
                    newText = await generateNextMessageWithAI(
                      targetConv.messages,
                      inbox?.name || 'General',
                      currentAccount.name,
                      currentAccount.industry,
                      aiSettings
                    );
                  } catch (error) {
                    console.warn("AI message generation failed, falling back to faker.", error);
                  }
                }

                let newMessage: Message;
                let lastMessageFrom: 'contact' | 'user' | 'team';
                let lastMessageUser: string | undefined;

                if (senderType === 'user' && targetConv.assignedUser) {
                  newMessage = {
                    id: faker.string.uuid(),
                    text: newText,
                    timestamp: new Date(),
                    sender: 'user',
                    type: 'outgoing',
                    userName: targetConv.assignedUser.name,
                    userAvatar: targetConv.assignedUser.avatar,
                  };
                  lastMessageFrom = targetConv.assignedUser.id === currentUser?.id ? 'user' : 'team';
                  lastMessageUser = lastMessageFrom === 'user' ? 'You' : targetConv.assignedUser.name;
                } else {
                  newMessage = {
                    id: faker.string.uuid(),
                    text: newText,
                    timestamp: new Date(),
                    sender: 'contact',
                    type: 'incoming',
                  };
                  lastMessageFrom = 'contact';
                  lastMessageUser = undefined;
                }

                setConversations(currentConversations => 
                  currentConversations.map(conv => 
                    conv.id === targetConv.id 
                      ? { 
                          ...conv, 
                          messages: [...conv.messages, newMessage],
                          lastMessage: newMessage.text,
                          lastTime: newMessage.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                          date: newMessage.timestamp,
                          lastMessageFrom: lastMessageFrom,
                          lastMessageUser: lastMessageUser,
                          unread: lastMessageFrom === 'contact',
                        } 
                      : conv
                  )
                );
              };

              generateAndApplyNewMessage();
              return prev; // Return previous state immediately, update will be async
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
  }, [setConversations, currentUser, data.inboxes, currentAccount]);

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