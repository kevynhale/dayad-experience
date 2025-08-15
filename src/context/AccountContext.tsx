import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from "react";
import { faker } from "@faker-js/faker";
import { generateDemoData, DemoData } from "@/data/generateDemoData";
import i18n from "@/i18n";
import { REGIONS } from "@/pages/DemoData";

// Generate 5 random account names
function generateAccountNames() {
  return Array.from({ length: 5 }).map(() => faker.company.name());
}

type AccountContextType = {
  accounts: string[];
  currentAccount: string;
  setCurrentAccount: (name: string) => void;
   DemoData;
  resetAccountData: () => Promise<void>;
  switchRegion: (region: string, lang: string, fakerLocale: string) => void;
};

const AccountContext = createContext<AccountContextType | undefined>(undefined);

// Function to get the initial region from URL or default
const getInitialRegion = () => {
  const params = new URLSearchParams(window.location.search);
  const regionParam = params.get('region');
  const region = REGIONS.find(r => r.value === regionParam);
  return region || REGIONS[0];
};

export function AccountProvider({ children }: { children: React.ReactNode }) {
  const [accounts] = useState<string[]>(generateAccountNames());
  const [currentAccount, setCurrentAccount] = useState<string>(accounts[0]);
  const [currentRegion, setCurrentRegion] = useState(getInitialRegion);
  
  const [dataMap, setDataMap] = useState<Record<string, DemoData>>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initialRegion = getInitialRegion();
    i18n.changeLanguage(initialRegion.lang);
    
    const loadInitialData = async () => {
      const map: Record<string, DemoData> = {};
      for (const name of accounts) {
        map[name] = await generateDemoData(name, initialRegion.fakerLocale);
      }
      setDataMap(map);
      setIsLoading(false);
    };
    loadInitialData();
  }, [accounts]);

  const data = useMemo(() => {
    return dataMap[currentAccount] || { users: [], userGroups: [], inboxes: [], phoneNumbers: [], extensions: [], roles: [], dialPlans: [] };
  }, [currentAccount, dataMap]);

  const resetAccountData = useCallback(async () => {
    const newData = await generateDemoData(currentAccount + Date.now(), currentRegion.fakerLocale);
    setDataMap(prev => ({
      ...prev,
      [currentAccount]: newData,
    }));
  }, [currentAccount, currentRegion.fakerLocale]);

  const switchRegion = useCallback(async (regionValue: string, lang: string, fakerLocale: string) => {
    const newRegion = REGIONS.find(r => r.value === regionValue);
    if (newRegion) {
      setCurrentRegion(newRegion);
      i18n.changeLanguage(lang);
      setIsLoading(true);
      const newMap: Record<string, DemoData> = {};
      for (const name of accounts) {
        newMap[name] = await generateDemoData(name + regionValue, fakerLocale);
      }
      setDataMap(newMap);
      setIsLoading(false);
    }
  }, [accounts]);

  if (isLoading) {
    return <div>Loading...</div>; // Or a proper loading spinner
  }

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