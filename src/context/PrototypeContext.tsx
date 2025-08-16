import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Prototype = {
  id: string;
  title: string;
  description: string;
  featureFlag: string;
  implementationDetails: string;
};

type PrototypeContextType = {
  prototypes: Prototype[];
  addPrototypes: (newPrototypes: Omit<Prototype, 'id'>[]) => void;
  activeFeatureFlag: string | null;
  setActiveFeatureFlag: (flag: string | null) => void;
};

const PrototypeContext = createContext<PrototypeContextType | undefined>(undefined);

export function PrototypeProvider({ children }: { children: ReactNode }) {
  const [prototypes, setPrototypes] = useState<Prototype[]>([]);
  const [activeFeatureFlag, setActiveFeatureFlag] = useState<string | null>(null);

  const addPrototypes = (newPrototypesData: Omit<Prototype, 'id'>[]) => {
    const newPrototypes: Prototype[] = newPrototypesData.map(p => ({
      id: `proto-${Date.now()}-${Math.random()}`,
      ...p,
    }));
    setPrototypes(prev => [...prev, ...newPrototypes]);
  };

  return (
    <PrototypeContext.Provider value={{ prototypes, addPrototypes, activeFeatureFlag, setActiveFeatureFlag }}>
      {children}
    </PrototypeContext.Provider>
  );
}

export function usePrototypes() {
  const context = useContext(PrototypeContext);
  if (!context) {
    throw new Error('usePrototypes must be used within a PrototypeProvider');
  }
  return context;
}