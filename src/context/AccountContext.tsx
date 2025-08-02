import React, { createContext, useContext, useState, useMemo } from "react";
import { faker } from "@faker-js/faker";
import { generateDemoData, DemoData } from "@/data/generateDemoData";

// Generate 5 random account names
function generateAccountNames() {
  return Array.from({ length: 5 }).map(() => faker.company.name());
}

type AccountContextType = {
  accounts: string[];
  currentAccount: string;
  setCurrentAccount: (name: string) => void;
  data: DemoData;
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

  // Only generate data for a new account if it doesn't exist yet
  const data = useMemo(() => {
    if (!dataMap[currentAccount]) {
      // Only update dataMap if the account is truly new
      const newData = generateDemoData(currentAccount);
      setDataMap((prev) => ({
        ...prev,
        [currentAccount]: newData,
      }));
      return newData;
    }
    return dataMap[currentAccount];
    // Only depend on currentAccount and dataMap[currentAccount]
    // eslint-disable-next-line
  }, [currentAccount, dataMap[currentAccount]]);

  return (
    <AccountContext.Provider
      value={{
        accounts,
        currentAccount,
        setCurrentAccount: (name: string) => {
          setCurrentAccount(name);
        },
        data,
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