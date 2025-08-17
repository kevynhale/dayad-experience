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
import { REGIONS } from '@/pages/GoToWorkspace';
import { INDUSTRIES } from '@/data/generateDemoData';
import { Input } from '@/components/ui/input';

type EngineStates = Record<string, { enabled: boolean; interval: number }>;

const ENGINES_CONFIG = [
  { key: 'inbox', defaultInterval: 10000 },
  { key: 'calls', defaultInterval: 15000 },
  { key: 'user_status', defaultInterval: 2000 },
];

const CONFIG_STORAGE_KEY = "dataCustomizationConfig";

export default function DataCustomization() {
  const { resetAccountDataWithConfig, switchRegion, switchIndustry, currentRegion } = useAccount();
  const { draftConfig, setDraftConfig } = useDataCustomization();
  const [isDirty, setIsDirty] = useState(false);
  const [engineStates, setEngineStates] = useState<EngineStates>({});
  const [region, setRegion] = useState(currentRegion);
  const [industry, setIndustry] = useState(draftConfig.addons?.industry || INDUSTRIES[0]);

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

  // Save config to localStorage
  const handleSaveConfig = () => {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(draftConfig));
  };

  // Load config from localStorage
  const handleLoadConfig = () => {
    const saved = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (saved) {
      try {
        setDraftConfig(JSON.parse(saved));
        setIsDirty(true);
      } catch {}
    }
  };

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

  // Handle region change
  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = e.target.value;
    setRegion(selected);
    const regionObj = REGIONS.find(r => r.value === selected);
    if (regionObj) {
      switchRegion(regionObj.value, regionObj.lang, regionObj.fakerLocale);
      setIsDirty(true);
    }
  };

  // Handle industry change
  const handleIndustryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = e.target.value;
    setIndustry(selected);
    switchIndustry(selected);
    setDraftConfig(prev => ({
      ...prev,
      addons: {
        ...prev.addons,
        industry: selected,
      },
    }));
    setIsDirty(true);
  };

  return (
    <div className="relative h-full">
      <div className="p-8 pb-24 overflow-y-auto h-full">
        <NavigationGuard when={isDirty} onSave={handleSave} onDiscard={handleDiscard} />
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Data Customization</h1>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleLoadConfig}>Load Config</Button>
            <Button variant="outline" onClick={handleSaveConfig}>Save Config</Button>
            <Button onClick={handleSave}>Generate New Demo Data</Button>
          </div>
        </div>
        <div className="flex items-center gap-8 mb-8">
          <div>
            <label className="block text-sm font-medium mb-1">Region</label>
            <select
              className="border border-gray-300 rounded px-3 py-2 text-base"
              value={region}
              onChange={handleRegionChange}
            >
              {REGIONS.map(r => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Industry</label>
            <select
              className="border border-gray-300 rounded px-3 py-2 text-base"
              value={industry}
              onChange={handleIndustryChange}
            >
              {INDUSTRIES.map(ind => (
                <option key={ind} value={ind}>{ind}</option>
              ))}
            </select>
          </div>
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