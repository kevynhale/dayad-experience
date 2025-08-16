import { createContext } from "react";

export type CallState = 'idle' | 'incoming' | 'connecting' | 'active';
export type Contact = { name: string; number: string; avatar?: string };

type CallContextType = {
  callState: CallState;
  contact: Contact | null;
  timer: number;
  receiveCall: (contact: Contact) => void;
  startCall: (contact: Contact) => void;
  answerCall: () => void;
  endCall: () => void;
  isSoftphoneOpen: boolean;
  openSoftphone: () => void;
  closeSoftphone: () => void;
};

export const CallContext = createContext<CallContextType | undefined>(undefined);