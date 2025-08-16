import React, { createContext, useContext, useState, ReactNode } from 'react';

const ALL_RESOURCES = ['Inbox', 'Shared Voicemail Box', 'Ring Group', 'Call Queue', 'Meetings'];

const initialResourceConfig = ALL_RESOURCES.reduce((acc, resource) => {
  const config: { enabled: boolean; userConfig: boolean; min?: number; max?: number } = {
    enabled: true,
    userConfig: true,
  };
  if (resource === 'Inbox') {
    config.min = 3;
    config.max = 7;
  }
  acc[resource] = config;
  return acc;
}, {} as Record<string, { enabled: boolean; userConfig: boolean; min?: number; max?: number }>);

type ResourceConfig = typeof initialResourceConfig;

type DataCustomizationContextType = {
  resourceConfig: ResourceConfig;
  setResourceConfig: React.Dispatch<React.SetStateAction<ResourceConfig>>;
};

const DataCustomizationContext = createContext<DataCustomizationContextType | undefined>(undefined);

export function DataCustomizationProvider({ children }: { children: ReactNode }) {
  const [resourceConfig, setResourceConfig] = useState<ResourceConfig>(initialResourceConfig);

  return (
    <DataCustomizationContext.Provider value={{ resourceConfig, setResourceConfig }}>
      {children}
    </DataCustomizationContext.Provider>
  );
}

export function useDataCustomization() {
  const context = useContext(DataCustomizationContext);
  if (!context) {
    throw new Error('useDataCustomization must be used within a DataCustomizationProvider');
  }
  return context;
}