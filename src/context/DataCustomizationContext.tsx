import React, { createContext, useContext, useState, ReactNode } from 'react';

export const ALL_RESOURCES = ['Inbox', 'Shared Voicemail Box', 'Ring Group', 'Call Queue', 'Meetings'];
export const ALL_ROLES = ['Super Admin', 'Admin', 'CC Admin', 'Agent', 'Supervisor', 'Employee', 'Manager'];

export type ResourceSettings = {
  enabled: boolean;
  userConfig: boolean;
  min?: number;
  max?: number;
  userRange?: { min: number; max: number };
  channelRange?: { min: number; max: number };
};

export type ResourceConfig = Record<string, ResourceSettings>;

export type CustomizationConfig = {
  licenseName: string;
  addons: {
    phone: boolean;
    customerEngagementStandard: boolean;
    customerEngagementPro: boolean;
    advancedAnalytics: boolean;
    aiReceptionist: boolean;
    integrationsEnabled: boolean;
    integrations: 'Standard' | 'Automotive';
    webinars: boolean;
    meetings: boolean;
    attendantConsole: boolean;
    contactCenterComplete: boolean;
  };
  resourceConfig: ResourceConfig;
  selectedRoles: string[];
};

export const initialResourceConfig: ResourceConfig = ALL_RESOURCES.reduce((acc, resource) => {
  const config: ResourceSettings = {
    enabled: true,
    userConfig: true,
  };
  if (resource === 'Inbox') {
    config.min = 3;
    config.max = 7;
    config.userRange = { min: 2, max: 8 };
    config.channelRange = { min: 0, max: 2 };
  }
  acc[resource] = config;
  return acc;
}, {} as ResourceConfig);

export const initialCustomizationConfig: CustomizationConfig = {
  licenseName: 'GoTo Connect Standard',
  addons: {
    phone: true,
    customerEngagementStandard: true,
    customerEngagementPro: true,
    advancedAnalytics: true,
    aiReceptionist: true,
    integrationsEnabled: true,
    integrations: 'Standard',
    webinars: true,
    meetings: true,
    attendantConsole: true,
    contactCenterComplete: true,
  },
  resourceConfig: initialResourceConfig,
  selectedRoles: ALL_ROLES,
};

type DataCustomizationContextType = {
  draftConfig: CustomizationConfig;
  setDraftConfig: React.Dispatch<React.SetStateAction<CustomizationConfig>>;
};

const DataCustomizationContext = createContext<DataCustomizationContextType | undefined>(undefined);

export function DataCustomizationProvider({ children }: { children: ReactNode }) {
  const [draftConfig, setDraftConfig] = useState<CustomizationConfig>(initialCustomizationConfig);

  return (
    <DataCustomizationContext.Provider value={{ draftConfig, setDraftConfig }}>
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