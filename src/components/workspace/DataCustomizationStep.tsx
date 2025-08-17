import React, { useState, useEffect, useMemo, useRef, forwardRef, useImperativeHandle } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Check, ChevronsUpDown, Info, Upload, Download, AlertTriangle } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { useAccount } from '@/context/AccountContext';
import { useUser } from '@/context/UserContext';
import { INDUSTRIES } from '@/data/generateDemoData';
import { REGIONS } from '@/pages/GoToWorkspace';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { Link } from 'react-router-dom';
import { showSuccess, showError } from '@/utils/toast';
import { useDataCustomization, ALL_ROLES, ALL_RESOURCES, CustomizationConfig, initialCustomizationConfig } from '@/context/DataCustomizationContext';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { DataEnginesStep } from './DataEnginesStep';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const SAVED_CONFIGS_KEY = 'gotoDemoSavedConfigs';
const ENGINE_STATES_KEY = 'demoEngineStates';

const ENGINES_CONFIG = [
  { key: 'inbox', defaultInterval: 5000 },
  { key: 'calls', defaultInterval: 15000 },
  { key: 'user_status', defaultInterval: 2000 },
];

type SavedConfig = {
  name: string;
  config: CustomizationConfig;
  engineStates: Record<string, { enabled: boolean; interval: number }>;
};

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

const isObject = (item: any) => (item && typeof item === 'object' && !Array.isArray(item));

function deepMerge<T extends object>(target: T, source: Partial<T>): T {
  const output = { ...target };
  if (isObject(target) && isObject(source)) {
    Object.keys(source).forEach(key => {
      const sourceKey = key as keyof T;
      if (isObject(source[sourceKey]) && key in target && isObject(target[sourceKey])) {
        output[sourceKey] = deepMerge(target[sourceKey] as object, source[sourceKey] as object) as T[keyof T];
      } else {
        Object.assign(output, { [key]: source[sourceKey] });
      }
    });
  }
  return output;
}

export const DataCustomizationStep = forwardRef<{ handleSave: () => void; handleDiscard: () => void }, { onDirtyChange: (isDirty: boolean) => void }>(({ onDirtyChange }, ref) => {
  const { data, switchRegion, switchIndustry, currentRegion, resetAccountDataWithConfig } = useAccount();
  const { currentUser, switchUser } = useUser();
  const { draftConfig, setDraftConfig } = useDataCustomization();

  const [userSearch, setUserSearch] = useState('');
  const [userOpen, setUserOpen] = useState(false);
  const [regionOpen, setRegionOpen] = useState(false);
  const [industryOpen, setIndustryOpen] = useState(false);
  const [region, setRegion] = useState(currentRegion);

  const [savedConfigs, setSavedConfigs] = useState<SavedConfig[]>([]);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [newConfigName, setNewConfigName] = useState('');
  const [loadedConfigName, setLoadedConfigName] = useState<string | null>(null);
  const [saveMode, setSaveMode] = useState<'new' | 'update'>('new');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [engineStates, setEngineStates] = useState(() => {
    try {
      const saved = localStorage.getItem(ENGINE_STATES_KEY);
      if (saved) return JSON.parse(saved);
    } catch (error) { console.error(error); }
    const initialState: Record<string, { enabled: boolean; interval: number }> = {};
    ENGINES_CONFIG.forEach(engine => {
      initialState[engine.key] = { enabled: true, interval: engine.defaultInterval };
    });
    return initialState;
  });

  const [initialState, setInitialState] = useState({
    config: draftConfig,
    engines: engineStates,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SAVED_CONFIGS_KEY);
      if (saved) setSavedConfigs(JSON.parse(saved));
    } catch (error) { console.error(error); }
  }, []);

  const isDirtyFromLoaded = useMemo(() => {
    if (!loadedConfigName) return false;
    const loadedConfig = savedConfigs.find(c => c.name === loadedConfigName);
    if (!loadedConfig) return false;
    const isConfigDirty = JSON.stringify(draftConfig) !== JSON.stringify(loadedConfig.config);
    const areEnginesDirty = JSON.stringify(engineStates) !== JSON.stringify(loadedConfig.engineStates);
    return isConfigDirty || areEnginesDirty;
  }, [draftConfig, engineStates, loadedConfigName, savedConfigs]);

  useEffect(() => {
    const isConfigDirty = JSON.stringify(draftConfig) !== JSON.stringify(initialState.config);
    const areEnginesDirty = JSON.stringify(engineStates) !== JSON.stringify(initialState.engines);
    onDirtyChange(isConfigDirty || areEnginesDirty);
  }, [draftConfig, engineStates, initialState, onDirtyChange]);

  const updateSavedConfig = (name: string, config: CustomizationConfig, engines: typeof engineStates) => {
    const newConfig: SavedConfig = { name, config, engineStates: engines };
    const updatedConfigs = savedConfigs.map(c => c.name === name ? newConfig : c);
    setSavedConfigs(updatedConfigs);
    localStorage.setItem(SAVED_CONFIGS_KEY, JSON.stringify(updatedConfigs));
  };

  useImperativeHandle(ref, () => ({
    handleSave() {
      resetAccountDataWithConfig(draftConfig);
      localStorage.setItem(ENGINE_STATES_KEY, JSON.stringify(engineStates));
      window.dispatchEvent(new StorageEvent('storage', { key: ENGINE_STATES_KEY, newValue: JSON.stringify(engineStates) }));
      setInitialState({ config: draftConfig, engines: engineStates });
      if (loadedConfigName) {
        updateSavedConfig(loadedConfigName, draftConfig, engineStates);
      }
    },
    handleDiscard() {
      setDraftConfig(initialState.config);
      setEngineStates(initialState.engines);
    }
  }));

  const users = data.users || [];

  const sortedUsers = useMemo(() => {
    if (!currentUser) return users;
    return [currentUser, ...users.filter(u => u.id !== currentUser.id)];
  }, [users, currentUser]);

  const filteredUsers = sortedUsers.filter(user =>
    user.name.toLowerCase().includes(userSearch.toLowerCase())
  );

  const handleRegionChange = (newRegionValue: string) => {
    const newRegion = REGIONS.find(r => r.value === newRegionValue);
    if (newRegion) {
      setRegion(newRegion.value);
      switchRegion(newRegion.value, newRegion.lang, newRegion.fakerLocale);
    }
  };

  const handleIndustryChange = (newIndustry: string) => {
    switchIndustry(newIndustry);
  };

  const handleAddonChange = (addon: keyof Omit<typeof draftConfig.addons, 'customerEngagementTier'>, value: boolean) => {
    setDraftConfig(prev => ({
      ...prev,
      addons: { ...prev.addons, [addon]: value },
    }));
  };

  const handleTierChange = (value: 'none' | 'standard' | 'pro' | 'contactCenter') => {
    setDraftConfig(prev => ({
      ...prev,
      addons: {
        ...prev.addons,
        customerEngagementTier: value,
      },
    }));
  };

  const handleRoleToggle = (role: string) => {
    setDraftConfig(prev => {
      const currentRoles = prev.selectedRoles || [];
      const newSelectedRoles = currentRoles.includes(role)
        ? currentRoles.filter(r => r !== role)
        : [...currentRoles, role];
      return { ...prev, selectedRoles: newSelectedRoles };
    });
  };

  const handleEngineStateChange = (key: string, value: { enabled: boolean; interval: number }) => {
    setEngineStates(prev => ({ ...prev, [key]: value }));
  };

  const handleSaveConfig = () => {
    const nameToSave = saveMode === 'update' && loadedConfigName ? loadedConfigName : newConfigName.trim();
    if (!nameToSave) return;

    const newConfig: SavedConfig = {
      name: nameToSave,
      config: draftConfig,
      engineStates: engineStates,
    };

    let updatedConfigs;
    if (saveMode === 'update' && loadedConfigName) {
      updatedConfigs = savedConfigs.map(c => c.name === loadedConfigName ? newConfig : c);
    } else {
      if (savedConfigs.some(c => c.name === nameToSave)) {
        showError("A configuration with this name already exists.");
        return;
      }
      updatedConfigs = [...savedConfigs, newConfig];
    }
    
    setSavedConfigs(updatedConfigs);
    localStorage.setItem(SAVED_CONFIGS_KEY, JSON.stringify(updatedConfigs));
    setIsSaveModalOpen(false);
    setNewConfigName('');
    setLoadedConfigName(nameToSave);
    showSuccess(`Configuration "${nameToSave}" saved!`);
  };

  const handleLoadConfig = (configName: string) => {
    const savedConfig = savedConfigs.find(c => c.name === configName);
    if (savedConfig) {
      const mergedConfig = deepMerge(initialCustomizationConfig, savedConfig.config);
      setDraftConfig(mergedConfig);
      setEngineStates(savedConfig.engineStates);
      setLoadedConfigName(savedConfig.name);
      setInitialState({ config: mergedConfig, engines: savedConfig.engineStates });
      showSuccess(`Configuration "${savedConfig.name}" loaded.`);
    }
  };

  const handleDownloadConfig = () => {
    const configToSave: Omit<SavedConfig, 'name'> = {
      config: draftConfig,
      engineStates: engineStates,
    };
    const json = JSON.stringify(configToSave, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${loadedConfigName || 'custom-config'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleUploadConfig = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result;
        if (typeof content === 'string') {
          const uploadedData = JSON.parse(content);
          if (uploadedData.config && uploadedData.engineStates) {
            handleLoadConfig(uploadedData);
            showSuccess(`Configuration "${file.name}" uploaded and applied.`);
          } else {
            showError("Invalid configuration file format.");
          }
        }
      } catch (error) {
        showError("Failed to read or parse the configuration file.");
      }
    };
    reader.readAsText(file);
    event.target.value = ''; // Reset file input
  };

  const selectedResourcesCount = Object.values(draftConfig.resourceConfig).filter(r => r.enabled).length;

  return (
    <div className="p-8 space-y-10">
      <section>
        <h2 className="text-xl font-semibold mb-2">Configuration Management</h2>
        <p className="text-gray-600 mb-6">
          Save your current setup or load a previously saved configuration to quickly switch between different demo scenarios.
        </p>
        <div className="p-4 border border-gray-200 rounded-lg flex items-center justify-between">
          <div>
            <h3 className="font-medium">Load & Save Configuration</h3>
            <p className="text-sm text-gray-500">Select a saved configuration or manage your files.</p>
          </div>
          <div className="flex items-center gap-2">
            <Select onValueChange={handleLoadConfig} value={loadedConfigName || ''}>
              <SelectTrigger className="w-[220px]">
                <SelectValue placeholder="Select a configuration" />
              </SelectTrigger>
              <SelectContent className="z-[210]">
                {savedConfigs.map(c => <SelectItem key={c.name} value={c.name}>{c.name}{loadedConfigName === c.name && isDirtyFromLoaded ? '*' : ''}</SelectItem>)}
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={() => fileInputRef.current?.click()}><Upload className="w-4 h-4 mr-2" /> Upload</Button>
            <input type="file" ref={fileInputRef} onChange={handleUploadConfig} accept=".json" className="hidden" />
            <Button variant="outline" onClick={handleDownloadConfig}><Download className="w-4 h-4 mr-2" /> Download</Button>
            <Button onClick={() => { setSaveMode(loadedConfigName && isDirtyFromLoaded ? 'update' : 'new'); setIsSaveModalOpen(true); }}>Save Current</Button>
          </div>
        </div>
        {loadedConfigName && isDirtyFromLoaded && (
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center gap-3 text-sm">
            <AlertTriangle className="w-5 h-5 text-yellow-600" />
            <p className="text-yellow-800">
              You have unsaved changes to the <span className="font-semibold">"{loadedConfigName}"</span> configuration.
            </p>
          </div>
        )}
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">Data Customization</h2>
        <p className="text-gray-600 mb-6">
          Simulate different user contexts by changing the active user, region, or industry. This will regenerate demo data to match the selected context.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 border border-gray-200 rounded-lg">
            <h3 className="font-medium mb-2">Current User</h3>
            <p className="text-sm text-gray-500 mb-3">Switch the active user context for the application.</p>
            <Popover open={userOpen} onOpenChange={setUserOpen}>
              <PopoverTrigger asChild>
                <Button variant="outline" role="combobox" aria-expanded={userOpen} className="w-full justify-between h-11">
                  {currentUser ? (
                    <div className="flex items-center gap-2">
                      <Avatar className="w-6 h-6">
                        <AvatarImage src={currentUser.avatar} />
                        <AvatarFallback>{getInitials(currentUser.name)}</AvatarFallback>
                      </Avatar>
                      <span className="truncate">{currentUser.name}</span>
                    </div>
                  ) : "Select user..."}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent onPointerDownOutside={(e) => e.preventDefault()} className="w-[--radix-popover-trigger-width] p-0 z-[210]" side="bottom" align="start">
                <div className="p-2">
                  <Input placeholder="Search users..." value={userSearch} onChange={(e) => setUserSearch(e.target.value)} className="mb-2" />
                </div>
                <div className="max-h-60 overflow-y-auto">
                  {filteredUsers.map(user => (
                    <button key={user.id} onClick={() => { switchUser(user.id); setUserOpen(false); }} className="w-full text-left flex items-center gap-2 px-3 py-2 hover:bg-gray-100">
                      <Check className={`w-4 h-4 ${currentUser?.id === user.id ? 'opacity-100' : 'opacity-0'}`} />
                      <Avatar className="w-6 h-6">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                      </Avatar>
                      <span className="truncate">{user.name}</span>
                    </button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg">
            <h3 className="font-medium mb-2">Region</h3>
            <p className="text-sm text-gray-500 mb-3">Generate localized data and set the application language.</p>
            <Popover open={regionOpen} onOpenChange={setRegionOpen}>
              <PopoverTrigger asChild>
                <Button variant="outline" role="combobox" aria-expanded={regionOpen} className="w-full justify-between h-11">
                  {REGIONS.find(r => r.value === region)?.label || "Select region..."}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent onPointerDownOutside={(e) => e.preventDefault()} className="w-[--radix-popover-trigger-width] p-0 z-[210]" side="bottom" align="start">
                <div className="max-h-60 overflow-y-auto">
                  {REGIONS.map(r => (
                    <button key={r.value} onClick={() => { handleRegionChange(r.value); setRegionOpen(false); }} className="w-full text-left flex items-center gap-2 px-3 py-2 hover:bg-gray-100">
                      <Check className={`w-4 h-4 ${region === r.value ? 'opacity-100' : 'opacity-0'}`} />
                      <span>{r.label}</span>
                    </button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg">
            <h3 className="font-medium mb-2">Industry</h3>
            <p className="text-sm text-gray-500 mb-3">Regenerate data for the current account based on an industry.</p>
            <Popover open={industryOpen} onOpenChange={setIndustryOpen}>
              <PopoverTrigger asChild>
                <Button variant="outline" role="combobox" aria-expanded={industryOpen} className="w-full justify-between h-11">
                  {data.industry || "Select industry..."}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent onPointerDownOutside={(e) => e.preventDefault()} className="w-[--radix-popover-trigger-width] p-0 z-[210]" side="bottom" align="start">
                <div className="max-h-60 overflow-y-auto">
                  {INDUSTRIES.map(industry => (
                    <button key={industry} onClick={() => { handleIndustryChange(industry); setIndustryOpen(false); }} className="w-full text-left flex items-center gap-2 px-3 py-2 hover:bg-gray-100">
                      <Check className={`w-4 h-4 ${data.industry === industry ? 'opacity-100' : 'opacity-0'}`} />
                      <span>{industry}</span>
                    </button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">License & Add-ons</h2>
        <p className="text-gray-600 mb-6">
          Configure the account license and select add-ons to tailor the demo experience.
        </p>
        <div className="p-4 border border-gray-200 rounded-lg">
          <div className="flex items-center mb-3">
            <h3 className="font-medium">Account License Name</h3>
          </div>
          <Input
            value={draftConfig.licenseName}
            onChange={(e) => setDraftConfig(prev => ({ ...prev, licenseName: e.target.value }))}
            className="w-full"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center mb-3">
              <h3 className="font-medium">Capabilities</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox id="phone" checked={draftConfig.addons.phone} onCheckedChange={(checked) => handleAddonChange('phone', Boolean(checked))} />
                <Label htmlFor="phone" className="flex items-center">Phone</Label>
                <Link to="/goto-workspace/license-detail/Phone" className="ml-2 text-gray-400 hover:text-gray-600">
                  <Info className="w-4 h-4" />
                </Link>
              </div>
              
              <RadioGroup value={draftConfig.addons.customerEngagementTier} onValueChange={(value) => handleTierChange(value as any)} className="space-y-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="standard" id="tier-standard" />
                  <Label htmlFor="tier-standard" className="flex items-center">Customer Engagement Standard</Label>
                  <Link to="/goto-workspace/license-detail/Customer%20Engagement%20Standard" className="ml-2 text-gray-400 hover:text-gray-600">
                    <Info className="w-4 h-4" />
                  </Link>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="pro" id="tier-pro" />
                  <Label htmlFor="tier-pro" className="flex items-center">Customer Engagement Pro I CX</Label>
                  <Link to="/goto-workspace/license-detail/Customer%20Engagement%20Pro" className="ml-2 text-gray-400 hover:text-gray-600">
                    <Info className="w-4 h-4" />
                  </Link>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="contactCenter" id="tier-cc" />
                  <Label htmlFor="tier-cc" className="flex items-center">Contact Center Complete</Label>
                  <Link to="/goto-workspace/license-detail/Contact%20Center%20Complete" className="ml-2 text-gray-400 hover:text-gray-600">
                    <Info className="w-4 h-4" />
                  </Link>
                </div>
              </RadioGroup>

              <div className="flex items-center space-x-2">
                <Checkbox id="meetings" checked={draftConfig.addons.meetings} onCheckedChange={(checked) => handleAddonChange('meetings', Boolean(checked))} />
                <Label htmlFor="meetings" className="flex items-center">Meetings</Label>
                <Link to="/goto-workspace/license-detail/Meetings" className="ml-2 text-gray-400 hover:text-gray-600">
                  <Info className="w-4 h-4" />
                </Link>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="webinars" checked={draftConfig.addons.webinars} onCheckedChange={(checked) => handleAddonChange('webinars', Boolean(checked))} />
                <Label htmlFor="webinars" className="flex items-center">Webinars</Label>
                <Link to="/goto-workspace/license-detail/Webinars" className="ml-2 text-gray-400 hover:text-gray-600">
                  <Info className="w-4 h-4" />
                </Link>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="attendant-console" checked={draftConfig.addons.attendantConsole} onCheckedChange={(checked) => handleAddonChange('attendantConsole', Boolean(checked))} />
                <Label htmlFor="attendant-console" className="flex items-center">Attendant Console</Label>
                <Link to="/goto-workspace/license-detail/Attendant%20Console" className="ml-2 text-gray-400 hover:text-gray-600">
                  <Info className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="p-4 border border-gray-200 rounded-lg">
            <h3 className="font-medium mb-3">Add-ons</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="advanced-analytics" checked={draftConfig.addons.advancedAnalytics} onCheckedChange={(checked) => handleAddonChange('advancedAnalytics', Boolean(checked))} />
                <Label htmlFor="advanced-analytics" className="flex items-center">Advanced Analytics</Label>
                <Link to="/goto-workspace/license-detail/Advanced%20Analytics" className="ml-2 text-gray-400 hover:text-gray-600">
                  <Info className="w-4 h-4" />
                </Link>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="ai-receptionist" checked={draftConfig.addons.aiReceptionist} onCheckedChange={(checked) => handleAddonChange('aiReceptionist', Boolean(checked))} />
                <Label htmlFor="ai-receptionist" className="flex items-center">AI Receptionist</Label>
                <Link to="/goto-workspace/license-detail/AI%20Receptionist" className="ml-2 text-gray-400 hover:text-gray-600">
                  <Info className="w-4 h-4" />
                </Link>
              </div>
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Checkbox
                    id="integrations"
                    checked={draftConfig.addons.integrationsEnabled}
                    onCheckedChange={(checked) => setDraftConfig(prev => ({ ...prev, addons: { ...prev.addons, integrationsEnabled: Boolean(checked) } }))}
                  />
                  <Label htmlFor="integrations" className="text-sm font-medium text-gray-700 flex items-center">Integrations</Label>
                  <Link to="/goto-workspace/license-detail/Integrations" className="ml-2 text-gray-400 hover:text-gray-600">
                    <Info className="w-4 h-4" />
                  </Link>
                </div>
                {draftConfig.addons.integrationsEnabled && (
                  <RadioGroup value={draftConfig.addons.integrations} onValueChange={(value) => setDraftConfig(prev => ({ ...prev, addons: { ...prev.addons, integrations: value as 'Standard' | 'Automotive' } }))} className="space-y-2 pl-6">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Standard" id="int-standard" />
                      <Label htmlFor="int-standard">Integrations</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Automotive" id="int-auto" />
                      <Label htmlFor="int-auto">Automotive Integrations</Label>
                    </div>
                  </RadioGroup>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">User and Resource Configuration</h2>
        <p className="text-gray-600 mb-6">
          Define the resources and roles to be configured for the generated users.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center mb-3">
              <h3 className="font-medium">Resources</h3>
              <Link to="/goto-workspace/resource-detail/Inbox" className="ml-2 text-gray-400 hover:text-gray-600">
                <Info className="w-4 h-4" />
              </Link>
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-between">
                  {selectedResourcesCount === ALL_RESOURCES.length ? 'All Resources' : `${selectedResourcesCount} selected`}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[--radix-popover-trigger-width] p-0 z-[210]">
                <div className="p-2 space-y-1">
                  {ALL_RESOURCES.map(resource => (
                    <div key={resource} className="p-2 hover:bg-gray-100 rounded-md">
                      <Label className="flex items-center gap-2">
                        <Checkbox
                          checked={draftConfig.resourceConfig[resource]?.enabled}
                          onCheckedChange={(checked) => setDraftConfig(prev => ({ ...prev, resourceConfig: { ...prev.resourceConfig, [resource]: { ...prev.resourceConfig[resource], enabled: Boolean(checked) } } }))}
                        />
                        {resource}
                      </Label>
                    </div>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center mb-3">
              <h3 className="font-medium">Roles</h3>
              <Link to="/goto-workspace/role-detail/Super%20Admin" className="ml-2 text-gray-400 hover:text-gray-600">
                <Info className="w-4 h-4" />
              </Link>
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-between">
                  {draftConfig.selectedRoles.length === ALL_ROLES.length ? 'All Roles' : `${draftConfig.selectedRoles.length} selected`}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[--radix-popover-trigger-width] p-0 z-[210]">
                <div className="p-2 space-y-1">
                  {ALL_ROLES.map(role => {
                    const isCCRole = ['CC Admin', 'Agent', 'Supervisor'].includes(role);
                    const isCERole = ['Employee', 'Manager'].includes(role);
                    const ccDisabled = isCCRole && draftConfig.addons.customerEngagementTier !== 'contactCenter';
                    const ceDisabled = isCERole && (draftConfig.addons.customerEngagementTier === 'none' || draftConfig.addons.customerEngagementTier === 'contactCenter');
                    const disabled = ccDisabled || ceDisabled;
                    
                    const tooltipContent = ccDisabled ? "Requires Contact Center Complete" : ceDisabled ? "Requires Customer Engagement" : null;

                    const item = (
                      <Label className={`flex items-center gap-2 p-2 rounded-md ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}`}>
                        <Checkbox
                          checked={draftConfig.selectedRoles.includes(role)}
                          onCheckedChange={() => handleRoleToggle(role)}
                          disabled={disabled}
                        />
                        {role}
                      </Label>
                    );

                    if (disabled) {
                      return (
                        <TooltipProvider key={role}>
                          <Tooltip>
                            <TooltipTrigger asChild><div className="w-full">{item}</div></TooltipTrigger>
                            <TooltipContent><p>{tooltipContent}</p></TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      );
                    }
                    return item;
                  })}
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </section>

      <section>
        <Accordion type="single" collapsible>
          <AccordionItem value="data-engines">
            <AccordionTrigger className="text-xl font-semibold">Data Simulation Engines</AccordionTrigger>
            <AccordionContent>
              <p className="text-gray-600 mb-6">
                Enable or disable real-time data simulation engines. These engines create dynamic, realistic activity in the application.
              </p>
              <DataEnginesStep engineStates={engineStates} onStateChange={handleEngineStateChange} />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <Dialog open={isSaveModalOpen} onOpenChange={setIsSaveModalOpen}>
        <DialogContent className="z-[210]">
          <DialogHeader>
            <DialogTitle>Save Configuration</DialogTitle>
          </DialogHeader>
          <div className="py-4 space-y-4">
            {loadedConfigName && isDirtyFromLoaded && (
              <RadioGroup value={saveMode} onValueChange={(v) => setSaveMode(v as 'new' | 'update')}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="update" id="update" />
                  <Label htmlFor="update">Update "{loadedConfigName}"</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="new" id="new" />
                  <Label htmlFor="new">Save as new configuration</Label>
                </div>
              </RadioGroup>
            )}
            {(saveMode === 'new' || !loadedConfigName || !isDirtyFromLoaded) && (
              <div>
                <Label htmlFor="config-name">Configuration Name</Label>
                <Input id="config-name" value={newConfigName} onChange={(e) => setNewConfigName(e.target.value)} />
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSaveModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveConfig}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
});