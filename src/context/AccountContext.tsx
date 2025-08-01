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

  // When switching account, generate new data if not already present
  const data = useMemo(() => {
    if (!dataMap[currentAccount]) {
      setDataMap((prev) => ({
        ...prev,
        [currentAccount]: generateDemoData(currentAccount),
      }));
      return generateDemoData(currentAccount);
    }
    return dataMap[currentAccount];
    // eslint-disable-next-line
  }, [currentAccount, dataMap]);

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