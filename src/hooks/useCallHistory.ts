import { useContext } from 'react';
import { CallHistoryContext, Call } from '@/context/CallHistoryContext';

export function useCallHistory() {
  const context = useContext(CallHistoryContext);
  if (context === undefined) {
    throw new Error("useCallHistory must be used within a CallHistoryProvider");
  }
  return context;
}

export type { Call };