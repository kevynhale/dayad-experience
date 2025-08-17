import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { useAccount } from "./AccountContext";
import { faker } from "@faker-js/faker";
import { Presence } from "@/data/initialModel";

// Re-using the Call type definition
export type Call = {
  id: number;
  name: string;
  type: "missed" | "outgoing" | "incoming";
  time: string;
  from: string;
  to: string;
  unread: boolean;
  duration: string | null;
  date: Date;
  avatar?: string;
  presence?: Presence;
};

type CallHistoryContextType = {
  calls: Call[];
  addCallToHistory: (call: Omit<Call, 'id' | 'time' | 'date' | 'unread'>) => void;
  updateCall: (id: number, updates: Partial<Call>) => void;
};

const CallHistoryContext = createContext<CallHistoryContextType | undefined>(undefined);

export function CallHistoryProvider({ children }: { children: ReactNode }) {
  const { data } = useAccount();
  const [calls, setCalls] = useState<Call[]>([]);

  useEffect(() => {
    if (data.contacts && data.users) {
      const { contacts, users } = data;
      const potentialCallers = [
        ...contacts.map(c => ({ name: c.name, number: c.phone, avatar: c.avatar, presence: undefined as Presence | undefined })),
        ...users.slice(0, 10).map(u => ({ name: u.name, number: u.extension, avatar: u.avatar, presence: u.presence })),
        ...Array.from({ length: 5 }).map(() => {
          const num = faker.phone.number();
          return { name: num, number: num, avatar: '', presence: undefined };
        })
      ];

      const TYPES: Array<Call["type"]> = ["missed", "outgoing", "incoming"];
      const now = new Date();
      const generatedCalls: Call[] = [];
      const count = faker.number.int({ min: 15, max: 30 });

      for (let i = 0; i < count; i++) {
        const daysAgo = Math.floor(Math.random() * 10);
        const date = new Date(now);
        date.setDate(now.getDate() - daysAgo);
        date.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));
        const time = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

        const caller = faker.helpers.arrayElement(potentialCallers);
        const type = TYPES[Math.floor(Math.random() * TYPES.length)];
        const from = type === "incoming" ? caller.number : "1022";
        const to = type === "incoming" ? "1022" : caller.number;
        const unread = Math.random() < 0.3 && type === "missed";
        let duration: string | null = null;
        if (type !== "missed") {
          const min = Math.floor(Math.random() * 5);
          const sec = Math.floor(Math.random() * 60);
          duration = `${min.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
        }
        generatedCalls.push({
          id: faker.number.int(),
          name: caller.name,
          type,
          time,
          from,
          to,
          unread,
          duration,
          date,
          avatar: caller.avatar,
          presence: caller.presence,
        });
      }
      generatedCalls.sort((a, b) => b.date.getTime() - a.date.getTime());
      setCalls(generatedCalls);
    }
  }, [data.contacts, data.users]);

  const addCallToHistory = useCallback((call: Omit<Call, 'id' | 'time' | 'date' | 'unread'>) => {
    const newCall: Call = {
      ...call,
      id: faker.number.int(),
      date: new Date(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      unread: false,
    };
    setCalls(prev => [newCall, ...prev]);
  }, []);

  const updateCall = useCallback((id: number, updates: Partial<Call>) => {
    setCalls(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  }, []);

  return (
    <CallHistoryContext.Provider value={{ calls, addCallToHistory, updateCall }}>
      {children}
    </CallHistoryContext.Provider>
  );
}

export function useCallHistory() {
  const context = useContext(CallHistoryContext);
  if (context === undefined) {
    throw new Error("useCallHistory must be used within a CallHistoryProvider");
  }
  return context;
}