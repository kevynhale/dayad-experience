import React, { useState, useEffect, useRef, useCallback } from "react";
import { CallContext, Contact } from "@/context/CallContext";
import { useCallHistory } from "@/context/CallHistoryContext";

export function CallProvider({ children }: { children: React.ReactNode }) {
  const [callState, setCallState] = useState<"idle" | "incoming" | "connecting" | "active">('idle');
  const [contact, setContact] = useState<Contact | null>(null);
  const [timer, setTimer] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const { addCallToHistory } = useCallHistory();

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
    if (callState === 'active' && contact) {
      const mins = Math.floor(timer / 60).toString().padStart(2, '0');
      const secs = (timer % 60).toString().padStart(2, '0');
      addCallToHistory({
        name: contact.name,
        type: 'outgoing', // Assuming all user-initiated calls are outgoing for now
        from: '1022',
        to: contact.number,
        duration: `${mins}:${secs}`,
      });
    }
    stopTimer();
    setCallState('idle');
    setContact(null);
    setTimer(0);
  }, [stopTimer, callState, contact, timer, addCallToHistory]);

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