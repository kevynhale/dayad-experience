import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useAccount } from '@/context/AccountContext';

export type EngageSettingsType = {
  includeCompany: boolean;
  includeOptOut: boolean;
  optOutMessage: string;
  sendConfirmation: boolean;
  confirmationMessage: string;
  messageAssistant: boolean;
  accountVariables: {
    companyName: string;
    companyAddress: string;
    companyEmail: string;
    companyPhoneNumber: string;
  };
  contactVariables: {
    firstName: string;
    lastName: string;
    fullName: string;
  };
};

const industryMessages: Record<string, { optOut: string; confirmation: string }> = {
  Tech: {
    optOut: "Reply STOP to unsubscribe from tech updates.",
    confirmation: "You've been unsubscribed from our tech mailing list. You won't receive further messages.",
  },
  Healthcare: {
    optOut: "Reply STOP to opt out of appointment reminders.",
    confirmation: "You have been unsubscribed from appointment reminders. Please contact our office directly for scheduling.",
  },
  Finance: {
    optOut: "Reply STOP to stop receiving financial alerts.",
    confirmation: "You have been unsubscribed from financial alerts. Your account remains active.",
  },
  Retail: {
    optOut: "Reply STOP to end promotional messages.",
    confirmation: "You're unsubscribed from our deals! You'll miss out on future offers, but you can resubscribe anytime.",
  },
  Manufacturing: {
    optOut: "Reply STOP to cancel supply chain notifications.",
    confirmation: "You have been unsubscribed from supply chain notifications.",
  },
  Automotive: {
    optOut: "Reply STOP to unsubscribe from service reminders.",
    confirmation: "You will no longer receive service reminders from us. Drive safely!",
  },
  Dentistry: {
    optOut: "Reply STOP to opt out of dental appointment reminders.",
    confirmation: "You have been unsubscribed from our dental reminders. We look forward to seeing you at your next appointment!",
  },
  Default: {
    optOut: "Reply STOP to opt out.",
    confirmation: "You have been unsubscribed. You will not receive any more messages from this number.",
  }
};

const getInitialSettings = (industry: string, accountName: string): EngageSettingsType => {
  const messages = industryMessages[industry] || industryMessages.Default;
  return {
    includeCompany: true,
    includeOptOut: true,
    optOutMessage: messages.optOut,
    sendConfirmation: true,
    confirmationMessage: messages.confirmation,
    messageAssistant: true,
    accountVariables: {
      companyName: accountName,
      companyAddress: "",
      companyEmail: "",
      companyPhoneNumber: "",
    },
    contactVariables: {
      firstName: "there",
      lastName: "there",
      fullName: "there",
    },
  };
};

type EngageSettingsContextType = {
  settings: EngageSettingsType;
  setSettings: (settings: EngageSettingsType) => void;
};

const EngageSettingsContext = createContext<EngageSettingsContextType | undefined>(undefined);

export function EngageSettingsProvider({ children }: { children: ReactNode }) {
  const { data, currentAccount } = useAccount();
  
  // Initialize state safely, providing default values if data is not yet available.
  const [settings, setSettings] = useState<EngageSettingsType>(() => {
    const industry = data?.industry || 'Default';
    const accountName = currentAccount || 'Default Account';
    return getInitialSettings(industry, accountName);
  });

  // Effect to update settings when the account context changes.
  useEffect(() => {
    if (data?.industry && currentAccount) {
      setSettings(getInitialSettings(data.industry, currentAccount));
    }
  }, [data?.industry, currentAccount]);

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