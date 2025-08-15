import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";

type CallState = 'idle' | 'incoming' | 'connecting' | 'active';
type Contact = { name: string; number: string; avatar?: string };

type CallContextType = {
  callState: CallState;
  contact: Contact | null;
  timer: number;
  receiveCall: (contact: Contact) => void;
  startCall: (contact: Contact) => void;
  answerCall: () => void;
  endCall: () => void;
};

const CallContext = createContext<CallContextType | undefined>(undefined);

export function CallProvider({ children }: { children: React.ReactNode }) {
  const [callState, setCallState] = useState<CallState>('idle');
  const [contact, setContact] = useState<Contact | null>(null);
  const [timer, setTimer] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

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

  const endCall = useCallback(() => {
    stopTimer();
    setCallState('idle');
    setContact(null);
    setTimer(0);
  }, [stopTimer]);

  const receiveCall = useCallback((contact: Contact) => {
    setContact(contact);
    setCallState('incoming');
  }, []);

  const startCall = useCallback((contact: Contact) => {
    setContact(contact);
    setCallState('connecting');
    // Simulate connection time
    setTimeout(() => {
      setCallState('active');
      startTimer();
    }, 2000);
  }, [startTimer]);

  const answerCall = useCallback(() => {
    if (callState === 'incoming') {
      setCallState('active');
      startTimer();
    }
  }, [callState, startTimer]);

  // Simulate an incoming call for demonstration
  useEffect(() => {
    const simulationTimeout = setTimeout(() => {
      if (callState === 'idle') {
        receiveCall({ name: 'Kevyn Hale', number: '(801) 900-4621' });
      }
    }, 3000); // 3 seconds after app loads

    return () => clearTimeout(simulationTimeout);
  }, [callState]); // Rerun if call ends to simulate another one later

  useEffect(() => {
    return () => stopTimer();
  }, [stopTimer]);

  return (
    <CallContext.Provider value={{ callState, contact, timer, receiveCall, startCall, answerCall, endCall }}>
      {children}
    </CallContext.Provider>
  );
}

export function useCall() {
  const context = useContext(CallContext);
  if (context === undefined) {
    throw new Error("useCall must be used within a CallProvider");
  }
  return context;
}