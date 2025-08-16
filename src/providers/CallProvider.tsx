import React, { useState, useEffect, useRef, useCallback } from "react";
import { CallContext, Contact } from "@/context/CallContext";

const STORAGE_KEY = 'liveCallState';

export function CallProvider({ children }: { children: React.ReactNode }) {
  const [callState, setCallState] = useState<"idle" | "incoming" | "connecting" | "active">('idle');
  const [contact, setContact] = useState<Contact | null>(null);
  const [timer, setTimer] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const updateStateFromStorage = ( any) => {
    if (data) {
      setCallState(data.callState || 'idle');
      setContact(data.contact || null);
      setTimer(data.timer || 0);
    } else {
      setCallState('idle');
      setContact(null);
      setTimer(0);
    }
  };

  useEffect(() => {
    try {
      const stateToStore = JSON.stringify({ callState, contact, timer });
      localStorage.setItem(STORAGE_KEY, stateToStore);
    } catch (error) {
      console.error("Could not save call state to localStorage", error);
    }
  }, [callState, contact, timer]);

  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && event.newValue) {
        try {
          const newState = JSON.parse(event.newValue);
          updateStateFromStorage(newState);
        } catch (error) {
          console.error("Could not parse call state from localStorage", error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  useEffect(() => {
    try {
      const savedState = localStorage.getItem(STORAGE_KEY);
      if (savedState) {
        updateStateFromStorage(JSON.parse(savedState));
      }
    } catch (error) {
      console.error("Could not load initial call state from localStorage", error);
    }
  }, []);

  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    stopTimer();
    setTimer(0);
    intervalRef.current = setInterval(() => {
      setTimer((prev) => prev + 1);
    }, 1000);
  }, [stopTimer]);

  useEffect(() => {
    if (callState === 'active' && !intervalRef.current) {
      startTimer();
    } else if (callState !== 'active') {
      stopTimer();
    }
  }, [callState, startTimer, stopTimer]);

  const endCall = useCallback(() => {
    stopTimer();
    setCallState('idle');
    setContact(null);
    setTimer(0);
    localStorage.removeItem(STORAGE_KEY);
  }, [stopTimer]);

  const receiveCall = useCallback((contact: Contact) => {
    setContact(contact);
    setCallState('incoming');
  }, []);

  const startCall = useCallback((contact: Contact) => {
    setContact(contact);
    setCallState('connecting');
    setTimeout(() => {
      setCallState('active');
    }, 2000);
  }, []);

  const answerCall = useCallback(() => {
    if (callState === 'incoming') {
      setCallState('active');
    }
  }, [callState]);

  return (
    <CallContext.Provider value={{ callState, contact, timer, receiveCall, startCall, answerCall, endCall }}>
      {children}
    </CallContext.Provider>
  );
}