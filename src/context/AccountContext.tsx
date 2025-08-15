import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from "react";
import { faker } from "@faker-js/faker";
import { generateDemoData, DemoData, INDUSTRIES } from "@/data/generateDemoData";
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
  resetAccountData: () => void;
  switchRegion: (region: string, lang: string, fakerLocale: string) => void;
  switchIndustry: (industry: string) => void;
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
  
  const [accountIndustries, setAccountIndustries] = useState<Record<string, string>>(() => {
    const industries: Record<string, string> = {};
    accounts.forEach(name => {
        industries[name] = faker.helpers.arrayElement(INDUSTRIES);
    });
    return industries;
  });

  const [dataMap, setDataMap] = useState<Record<string, DemoData>>(() => {
    const map: Record<string, DemoData> = {};
    const initialRegion = getInitialRegion();
    accounts.forEach((name) => {
      const industry = accountIndustries[name];
      map[name] = generateDemoData(name, initialRegion.fakerLocale, industry);
    });
    return map;
  });
  const [key, setKey] = useState(0); // A key to force re-renders

  useEffect(() => {
    i18n.changeLanguage(currentRegion.lang);
  }, [currentRegion]);

  const data = useMemo(() => {
    const industry = accountIndustries[currentAccount];
    return dataMap[currentAccount] || generateDemoData(currentAccount, currentRegion.fakerLocale, industry);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentAccount, dataMap, key, currentRegion, accountIndustries]);

  const resetAccountData = useCallback(() => {
    const industry = accountIndustries[currentAccount];
    setDataMap(prev => ({
      ...prev,
      [currentAccount]: generateDemoData(currentAccount + Date.now(), currentRegion.fakerLocale, industry), // Use a new seed
    }));
    setKey(k => k + 1); // Force re-render
  }, [currentAccount, currentRegion.fakerLocale, accountIndustries]);

  const switchRegion = useCallback((regionValue: string, lang: string, fakerLocale: string) => {
    const newRegion = REGIONS.find(r => r.value === regionValue);
    if (newRegion) {
      setCurrentRegion(newRegion);
      const industry = accountIndustries[currentAccount];
      setDataMap(prev => ({
        ...prev,
        [currentAccount]: generateDemoData(currentAccount + regionValue, fakerLocale, industry),
      }));
      i18n.changeLanguage(lang);
      setKey(k => k + 1);
    }
  }, [currentAccount, accountIndustries]);

  const switchIndustry = useCallback((industry: string) => {
    setAccountIndustries(prev => ({
        ...prev,
        [currentAccount]: industry,
    }));
    setDataMap(prev => ({
        ...prev,
        [currentAccount]: generateDemoData(currentAccount + industry, currentRegion.fakerLocale, industry),
    }));
    setKey(k => k + 1);
  }, [currentAccount, currentRegion.fakerLocale]);

  return (
    <AccountContext.Provider
      value={{
        accounts,
        currentAccount,
        setCurrentAccount,
        data,
        resetAccountData,
        switchRegion,
        switchIndustry,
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