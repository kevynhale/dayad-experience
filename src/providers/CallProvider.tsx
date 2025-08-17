import React, { useState, useEffect, useRef, useCallback } from "react";
import { CallContext, Contact } from "@/context/CallContext";
import { useCallHistory } from "@/context/CallHistoryContext";
import { ParkedCall } from "@/providers/CallProvider";

export type ParkedCall = {
    contact: Contact;
    duration: string;
    parkedBy: string;
};

export function CallProvider({ children }: { children: React.ReactNode }) {
  const [callState, setCallState] = useState<"idle" | "incoming" | "connecting" | "active">('idle');
  const [contact, setContact] = useState<Contact | null>(null);
  const [timer, setTimer] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const { addCallToHistory } = useCallHistory();
  const [isSoftphoneOpen, setIsSoftphoneOpen] = useState(false);
  const [parkedCall, setParkedCall] = useState<ParkedCall | null>(null);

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

  const openSoftphone = useCallback(() => setIsSoftphoneOpen(true), []);
  const closeSoftphone = useCallback(() => setIsSoftphoneOpen(false), []);

  const receiveCall = useCallback((contact: Contact) => {
    setContact(contact);
    setCallState('incoming');
  }, []);

  const startCall = useCallback((contact: Contact) => {
    setContact(contact);
    setCallState('connecting');
    openSoftphone();
    setTimeout(() => {
      setCallState('active');
    }, 2000);
  }, [openSoftphone]);

  const answerCall = useCallback(() => {
    if (callState === 'incoming') {
      setCallState('active');
      openSoftphone();
    }
  }, [callState, openSoftphone]);

  const parkCall = useCallback((contactToPark: Contact, duration: number, parkedBy: string) => {
    const mins = Math.floor(duration / 60).toString().padStart(2, '0');
    const secs = (duration % 60).toString().padStart(2, '0');
    setParkedCall({
        contact: contactToPark,
        duration: `${mins}:${secs}`,
        parkedBy: parkedBy,
    });
    endCall();
  }, [endCall]);

  return (
    <CallContext.Provider value={{ callState, contact, timer, receiveCall, startCall, answerCall, endCall, isSoftphoneOpen, openSoftphone, closeSoftphone, parkCall, parkedCall }}>
      {children}
    </CallContext.Provider>
  );
}