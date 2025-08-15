import React, { createContext, useContext, useState, useMemo, useCallback } from "react";
import { faker } from "@faker-js/faker";
import { generateDemoData, DemoData } from "@/data/generateDemoData";
import i18n from "@/i18n";

// Generate 5 random account names
function generateAccountNames() {
  return Array.from({ length: 5 }).map(() => faker.company.name());
}

type AccountContextType = {
  accounts: string[];
  currentAccount: string;
  setCurrentAccount: (name: string) => void;
   DemoData;
  resetAccountData: () => void;
  switchRegion: (region: string, lang: string) => void;
};

const AccountContext = createContext<AccountContextType | undefined>(undefined);

export function AccountProvider({ children }: { children: React.ReactNode }) {
  const [accounts] = useState<string[]>(generateAccountNames());
  const [currentAccount, setCurrentAccount] = useState<string>(accounts[0]);
  const [dataMap, setDataMap] = useState<Record<string, DemoData>>(() => {
    const map: Record<string, DemoData> = {};
    accounts.forEach((name) => {
      map[name] = generateDemoData(name);
    });
    return map;
  });
  const [key, setKey] = useState(0); // A key to force re-renders

  const data = useMemo(() => {
    return dataMap[currentAccount] || generateDemoData(currentAccount);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentAccount, dataMap, key]);

  const resetAccountData = useCallback(() => {
    setDataMap(prev => ({
      ...prev,
      [currentAccount]: generateDemoData(currentAccount + Date.now()), // Use a new seed
    }));
    setKey(k => k + 1); // Force re-render
  }, [currentAccount]);

  const switchRegion = useCallback((region: string, lang: string) => {
    // For simplicity, we'll just regenerate data for the current account with a new seed
    // A more complex implementation might use different seeds per region
    setDataMap(prev => ({
      ...prev,
      [currentAccount]: generateDemoData(currentAccount + region, lang),
    }));
    i18n.changeLanguage(lang);
    setKey(k => k + 1);
  }, [currentAccount]);

  return (
    <AccountContext.Provider
      value={{
        accounts,
        currentAccount,
        setCurrentAccount,
        data,
        resetAccountData,
        switchRegion,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
}

export function useAccount() {
  const ctx = useContext(AccountContext);
  if (!ctx) throw new Error("useAccount must be used within AccountProvider");
  return ctx;
}