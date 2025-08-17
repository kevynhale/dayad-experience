import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useAccount } from '@/context/AccountContext';
import { useDataCustomization, CustomizationConfig, initialCustomizationConfig } from '@/context/DataCustomizationContext';
import { SaveChangesFooter } from '@/components/workspace/SaveChangesFooter';
import { NavigationGuard } from '@/components/workspace/NavigationGuard';
import { LicenseCustomization } from '@/components/workspace/LicenseCustomization';
import { ResourceCustomization } from '@/components/workspace/ResourceCustomization';
import { RoleCustomization } from '@/components/workspace/RoleCustomization';
import { DataEnginesStep } from '@/components/workspace/DataEnginesStep';

type EngineStates = Record<string, { enabled: boolean; interval: number }>;

const ENGINES_CONFIG = [
  { key: 'inbox', defaultInterval: 10000 },
  { key: 'calls', defaultInterval: 15000 },
  { key: 'user_status', defaultInterval: 2000 },
];

export default function DataCustomization() {
  const { resetAccountDataWithConfig } = useAccount();
  const { draftConfig, setDraftConfig } = useDataCustomization();
  const [isDirty, setIsDirty] = useState(false);
  const [engineStates, setEngineStates] = useState<EngineStates>({});

  useEffect(() => {
    const savedStates = localStorage.getItem('demoEngineStates');
    if (savedStates) {
      setEngineStates(JSON.parse(savedStates));
    } else {
      const initialState: EngineStates = {};
      ENGINES_CONFIG.forEach(engine => {
        initialState[engine.key] = { enabled: true, interval: engine.defaultInterval };
      });
      setEngineStates(initialState);
    }
  }, []);

  const handleEngineStateChange = (key: string, value: { enabled: boolean; interval: number }) => {
    const newStates = { ...engineStates, [key]: value };
    setEngineStates(newStates);
    localStorage.setItem('demoEngineStates', JSON.stringify(newStates));
  };

  const handleConfigChange = (newConfig: CustomizationConfig) => {
    setDraftConfig(newConfig);
    setIsDirty(true);
  };

  const handleSave = () => {
    resetAccountDataWithConfig(draftConfig);
    setIsDirty(false);
  };

  const handleDiscard = () => {
    setDraftConfig(initialCustomizationConfig);
    setIsDirty(false);
  };

  return (
    <div className="relative h-full">
      <div className="p-8 pb-24 overflow-y-auto h-full">
        <NavigationGuard when={isDirty} onSave={handleSave} onDiscard={handleDiscard} />
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Data Customization</h1>
          <Button className="goto-workspace-primary" onClick={handleSave}>Generate New Demo Data</Button>
        </div>
        <div className="space-y-12">
          <LicenseCustomization config={draftConfig} onChange={handleConfigChange} />
          <ResourceCustomization config={draftConfig} onChange={handleConfigChange} />
          <RoleCustomization config={draftConfig} onChange={handleConfigChange} />
          <DataEnginesStep engineStates={engineStates} onStateChange={handleEngineStateChange} />
        </div>
      </div>
      {isDirty && <SaveChangesFooter onSave={handleSave} onDiscard={handleDiscard} />}
    </div>
  );
}