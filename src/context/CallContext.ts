import { createContext } from "react";
import { ParkedCall } from "@/providers/CallProvider";
import { Presence } from "@/data/initialModel";

export type CallState = 'idle' | 'incoming' | 'connecting' | 'active';
export type Contact = { name: string; number: string; avatar?: string; presence?: Presence };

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
  parkCall: (contact: Contact, duration: number, parkedBy: string) => void;
  parkedCall: ParkedCall | null;
};

export const CallContext = createContext<CallContextType | undefined>(undefined);