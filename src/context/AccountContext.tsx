import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from "react";
import { Faker, en, es, pt_BR, fr, de } from "@faker-js/faker";
import { generateDemoData, DemoData, INDUSTRIES } from "@/data/generateDemoData";
import i18n from "@/i18n";
import { REGIONS } from "@/pages/GoToWorkspace";
import { CustomizationConfig } from "./DataCustomizationContext";

type Account = {
  name: string;
  industry: string;
};

const localeMap = {
  en,
  es,
  pt_BR,
  fr,
  de,
};

// Generate 5 random accounts with industry-specific names
function generateAccounts(faker: Faker): Account[] {
  const industryNameGenerators: Record<string, () => string> = {
    Tech: () => `${faker.company.name()} ${faker.helpers.arrayElement(['Systems', 'Solutions', 'Innovations', 'Digital'])}`,
    Healthcare: () => `${faker.person.lastName()} ${faker.helpers.arrayElement(['Medical Center', 'Health Clinic', 'Wellness Group'])}`,
    Finance: () => `${faker.company.name()} ${faker.helpers.arrayElement(['Financial', 'Capital', 'Wealth'])}`,
    Retail: () => `${faker.company.name()} ${faker.helpers.arrayElement(['Goods', 'Market', 'Outfitters'])}`,
    Manufacturing: () => `${faker.company.name()} ${faker.helpers.arrayElement(['Industries', 'Manufacturing', 'Fabrication'])}`,
    Automotive: () => `${faker.person.lastName()} ${faker.helpers.arrayElement(['Motors', 'Auto Group', 'Dealership'])}`,
    Dentistry: () => `${faker.person.lastName()} ${faker.helpers.arrayElement(['Dental', 'Family Dentistry', 'Dental Care'])}`,
  };

  return Array.from({ length: 5 }).map(() => {
    const industry = faker.helpers.arrayElement(INDUSTRIES);
    const name = industryNameGenerators[industry]();
    return { name, industry };
  });
}

type AccountContextType = {
  accounts: string[];
  currentAccount: string;
  setCurrentAccount: (name: string) => void;
   DemoData;
  resetAccountData: () => void;
  resetAccountDataWithConfig: (config: CustomizationConfig) => void;
  updateAccountData: (updatedData: Partial<DemoData>) => void;
  switchRegion: (region: string, lang: string, fakerLocale: string) => void;
  switchIndustry: (industry: string) => void;
  currentRegion: string;
};

const AccountContext = createContext<AccountContextType | undefined>(undefined);

const REGION_STORAGE_KEY = 'demoRegion';

// Function to get the initial region from URL or localStorage
const getInitialRegion = () => {
  const params = new URLSearchParams(window.location.search);
  const regionParam = params.get('region');
  if (regionParam) {
    const regionFromUrl = REGIONS.find(r => r.value === regionParam);
    if (regionFromUrl) {
      localStorage.setItem(REGION_STORAGE_KEY, regionParam); // Sync localStorage with URL
      return regionFromUrl;
    }
  }

  const savedRegion = localStorage.getItem(REGION_STORAGE_KEY);
  if (savedRegion) {
    const regionFromStorage = REGIONS.find(r => r.value === savedRegion);
    if (regionFromStorage) {
      return regionFromStorage;
    }
  }

  return REGIONS[0]; // Default
};

export function AccountProvider({ children }: { children: React.ReactNode }) {
  const [currentRegion, setCurrentRegion] = useState(getInitialRegion);

  const [accounts, setAccounts] = useState<Account[]>(() => {
    const initialRegion = getInitialRegion();
    const faker = new Faker({ locale: [localeMap[initialRegion.fakerLocale as keyof typeof localeMap] || en] });
    return generateAccounts(faker);
  });
  const [currentAccountName, setCurrentAccountName] = useState<string>(accounts[0].name);

  const [dataMap, setDataMap] = useState<Record<string, DemoData>>(() => {
    const map: Record<string, DemoData> = {};
    const initialRegion = getInitialRegion();
    accounts.forEach((account) => {
      map[account.name] = generateDemoData(account.name, initialRegion.fakerLocale, account.industry);
    });
    return map;
  });
  const [key, setKey] = useState(0); // A key to force re-renders

  useEffect(() => {
    i18n.changeLanguage(currentRegion.lang);
  }, [currentRegion]);

  const data = useMemo(() => {
    const account = accounts.find(acc => acc.name === currentAccountName);
    const industry = account?.industry || INDUSTRIES[0];
    return dataMap[currentAccountName] || generateDemoData(currentAccountName, currentRegion.fakerLocale, industry);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentAccountName, dataMap, key, currentRegion, accounts]);

  const updateAccountData = useCallback((updatedData: Partial<DemoData>) => {
    setDataMap(prev => {
      const currentData = prev[currentAccountName] || {};
      return {
        ...prev,
        [currentAccountName]: {
          ...currentData,
          ...updatedData,
        } as DemoData,
      };
    });
    setKey(k => k + 1);
  }, [currentAccountName]);

  const resetAccountDataWithConfig = useCallback((config: CustomizationConfig) => {
    const account = accounts.find(acc => acc.name === currentAccountName);
    const industry = account?.industry || INDUSTRIES[0];
    setDataMap(prev => ({
      ...prev,
      [currentAccountName]: generateDemoData(currentAccountName + Date.now(), currentRegion.fakerLocale, industry, config),
    }));
    setKey(k => k + 1);
  }, [currentAccountName, currentRegion.fakerLocale, accounts]);

  const resetAccountData = useCallback(() => {
    const account = accounts.find(acc => acc.name === currentAccountName);
    const industry = account?.industry || INDUSTRIES[0];
    setDataMap(prev => ({
      ...prev,
      [currentAccountName]: generateDemoData(currentAccountName + Date.now(), currentRegion.fakerLocale, industry),
    }));
    setKey(k => k + 1);
  }, [currentAccountName, currentRegion.fakerLocale, accounts]);

  const switchRegion = useCallback((regionValue: string, lang: string, fakerLocale: string) => {
    const newRegion = REGIONS.find(r => r.value === regionValue);
    if (newRegion) {
      setCurrentRegion(newRegion);
      i18n.changeLanguage(lang);
      localStorage.setItem(REGION_STORAGE_KEY, newRegion.value); // Save to localStorage

      // Update URL without reloading the page
      const params = new URLSearchParams(window.location.search);
      params.set('region', newRegion.value);
      window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);

      const faker = new Faker({ locale: [localeMap[fakerLocale as keyof typeof localeMap] || en] });
      const newAccounts = generateAccounts(faker);
      setAccounts(newAccounts);

      const newCurrentAccountName = newAccounts[0].name;
      setCurrentAccountName(newCurrentAccountName);

      const newDataMap: Record<string, DemoData> = {};
      newAccounts.forEach((account) => {
        newDataMap[account.name] = generateDemoData(account.name, fakerLocale, account.industry);
      });
      setDataMap(newDataMap);

      setKey(k => k + 1);
    }
  }, []);

  const switchIndustry = useCallback((industry: string) => {
    setAccounts(prevAccounts =>
      prevAccounts.map(acc =>
        acc.name === currentAccountName ? { ...acc, industry } : acc
      )
    );
    setDataMap(prevDataMap => ({
      ...prevDataMap,
      [currentAccountName]: generateDemoData(currentAccountName + industry, currentRegion.fakerLocale, industry),
    }));
    setKey(k => k + 1);
  }, [currentAccountName, currentRegion.fakerLocale]);

  return (
    <AccountContext.Provider
      value={{
        accounts: accounts.map(a => a.name),
        currentAccount: currentAccountName,
        setCurrentAccount: setCurrentAccountName,
        data,
        resetAccountData,
        resetAccountDataWithConfig,
        updateAccountData,
        switchRegion,
        switchIndustry,
        currentRegion: currentRegion.value,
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