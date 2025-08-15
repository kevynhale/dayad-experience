import React, { createContext, useContext, useState, ReactNode } from 'react';

export type EngageSettingsType = {
  includeCompany: boolean;
  includeOptOut: boolean;
  optOutMessage: string;
  sendConfirmation: boolean;
  confirmationMessage: string;
  messageAssistant: boolean;
};

const defaultSettings: EngageSettingsType = {
  includeCompany: true,
  includeOptOut: true,
  optOutMessage: "Reply STOP to opt out.",
  sendConfirmation: true,
  confirmationMessage: "You have been unsubscribed. You will not receive any more messages from this number.",
  messageAssistant: true,
};

type EngageSettingsContextType = {
  settings: EngageSettingsType;
  setSettings: (settings: EngageSettingsType) => void;
};

const EngageSettingsContext = createContext<EngageSettingsContextType | undefined>(undefined);

export function EngageSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<EngageSettingsType>(defaultSettings);

  return (
    <EngageSettingsContext.Provider value={{ settings, setSettings }}>
      {children}
    </EngageSettingsContext.Provider>
  );
}

export function useEngageSettings() {
  const context = useContext(EngageSettingsContext);
  if (!context) {
    throw new Error('useEngageSettings must be used within an EngageSettingsProvider');
  }
  return context;
}