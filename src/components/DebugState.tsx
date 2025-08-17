import { useEffect } from 'react';
import { useAccount } from '@/context/AccountContext';
import { useUser } from '@/context/UserContext';
import { useConversations } from '@/context/ConversationContext';
import { useCallHistory } from '@/context/CallHistoryContext';
import { useEngageSettings } from '@/context/EngageSettingsContext';
import { usePrototypes } from '@/context/PrototypeContext';
import { useCall } from '@/hooks/useCall';

export function DebugState() {
  const account = useAccount();
  const user = useUser();
  const conversations = useConversations();
  const callHistory = useCallHistory();
  const engageSettings = useEngageSettings();
  const prototypes = usePrototypes();
  const call = useCall();

  useEffect(() => {
    (window as any).appState = {
      account,
      user,
      conversations,
      callHistory,
      engageSettings,
      prototypes,
      call,
    };
    console.log('App state is available on `window.appState`');
  }, [account, user, conversations, callHistory, engageSettings, prototypes, call]);

  return null;
}