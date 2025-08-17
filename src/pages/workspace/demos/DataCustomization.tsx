import React, { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Check, ChevronsUpDown, Info } from 'lucide-react';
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
import { showSuccess } from '@/utils/toast';
import { useDataCustomization, ALL_ROLES, ALL_RESOURCES, CustomizationConfig } from '@/context/DataCustomizationContext';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SaveChangesFooter } from '@/components/SaveChangesFooter';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { NavigationGuard } from '@/components/NavigationGuard';

// --- Data Engines Section ---
const ENGINES = [
  {
    key: 'inbox',
    name: 'Inbox Engine',
    description: 'Simulates incoming and outgoing conversations across various channels like SMS, email, and webchat. It intelligently assigns conversations to team members and generates realistic message threads based on inbox type (e.g., Sales, Support).',
  },
  {
    key: 'calls',
    name: 'Call Simulation Engine',
    description: 'Generates a history of incoming, outgoing, and missed calls. It also simulates live call events, such as an incoming call notification appearing in the app, to test real-time telephony features.',
  },
  {
    key: 'user_status',
    name: 'User Status Engine',
    description: 'Periodically updates the online status of various users in the account to simulate a live team environment. This helps in testing presence indicators and user availability features.',
  },
];

type EngineStates = Record<string, { enabled: boolean; interval: number }>;

function DataEnginesSection({ engineStates, onStateChange }: { engineStates: EngineStates; onStateChange: (key: string, value: { enabled: boolean; interval: number }) => void; }) {
  const handleEngineToggle = (key: string) => {
    onStateChange(key, {
      ...engineStates[key],
      enabled: !engineStates[key].enabled,
    });
  };

  const handleIntervalChange = (key: string, value: string) => {
    const interval = parseInt(value, 10);
    if (!isNaN(interval)) {
      onStateChange(key, {
        ...engineStates[key],
        interval,
      });
    }
  };

  return (
    <div className="space-y-4">
      {ENGINES.map(engine => (
        <div key={engine.key} className="p-4 border border-gray-200 rounded-lg">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-medium">{engine.name}</h3>
              <p className="text-sm text-gray-500 max-w-md mt-1">{engine.description}</p>
            </div>
            <Switch
              checked={engineStates[engine.key]?.enabled ?? false}
              onCheckedChange={() => handleEngineToggle(engine.key)}
            />
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <label className="flex items-center gap-3">
              <span className="text-sm font-medium">Run interval (ms):</span>
              <Input
                type="number"
                value={engineStates[engine.key]?.interval ?? ''}
                onChange={(e) => handleIntervalChange(engine.key, e.target.value)}
                className="w-32"
                disabled={!engineStates[engine.key]?.enabled}
              />
            </label>
          </div>
        </div>
      ))}
    </div>
  );
}

function getInitials(name: string) {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
}

// --- Main Component ---
export default function DataCustomization() {
  const { draftConfig, setDraftConfig, initialCustomizationConfig } = useDataCustomization();
  const { resetAccountDataWithConfig, switchRegion, switchIndustry, currentRegion, accounts, currentAccount, setCurrentAccount } = useAccount();
  const { currentUser } = useUser();

  const [engineStates, setEngineStates] = useState<EngineStates>(() => {
    try {
      const saved = localStorage.getItem('demoEngineStates');
      const parsed = saved ? JSON.parse(saved) : {};
      // Ensure all engines have a default state
      ENGINES.forEach(engine => {
        if (!parsed[engine.key]) {
          parsed[engine.key] = { enabled: true, interval: 10000 };
        }
      });
      return parsed;
    } catch {
      return {};
    }
  });
  const [initialEngineStates, setInitialEngineStates] = useState(engineStates);

  // Calculate isDirty BEFORE rendering anything
  const isDirty = React.useMemo(() => {
    const configIsDirty = JSON.stringify(draftConfig) !== JSON.stringify(initialCustomizationConfig);
    const enginesAreDirty = JSON.stringify(engineStates) !== JSON.stringify(initialEngineStates);
    return configIsDirty || enginesAreDirty;
  }, [draftConfig, engineStates, initialCustomizationConfig, initialEngineStates]);

  const handleSave = () => {
    resetAccountDataWithConfig(draftConfig);
    localStorage.setItem('demoEngineStates', JSON.stringify(engineStates));
    setInitialEngineStates(engineStates);
    // No need to set isDirty here, as it will recalc on next render
    showSuccess("Settings saved and data regenerated!");
  };

  const handleDiscard = () => {
    setDraftConfig(initialCustomizationConfig);
    setEngineStates(initialEngineStates);
    // No need to set isDirty here, as it will recalc on next render
  };

  const handleEngineStateChange = (key: string, value: { enabled: boolean; interval: number }) => {
    setEngineStates(prev => ({ ...prev, [key]: value }));
  };

  const handleAddonToggle = (addon: keyof CustomizationConfig['addons'], value: boolean | string) => {
    setDraftConfig(prev => ({
      ...prev,
      addons: { ...prev.addons, [addon]: value }
    }));
  };

  const handleRoleToggle = (role: string) => {
    setDraftConfig(prev => {
      const newRoles = prev.selectedRoles.includes(role)
        ? prev.selectedRoles.filter(r => r !== role)
        : [...prev, role];
      return { ...prev, selectedRoles: newRoles };
    });
  };

  const handleResourceToggle = (resource: string) => {
    setDraftConfig(prev => {
      const resourceConf = prev.resourceConfig[resource] || { enabled: false, userConfig: false };
      return {
        ...prev,
        resourceConfig: {
          ...prev.resourceConfig,
          [resource]: { ...resourceConf, enabled: !resourceConf.enabled }
        }
      };
    });
  };

  const currentAccountDetails = useMemo(() => {
    const account = accounts.find(acc => acc === currentAccount);
    return { name: currentAccount, industry: 'Tech' }; // Simplified industry mapping
  }, [currentAccount, accounts]);

  return (
    <div className="flex flex-col h-full">
      {/* NavigationGuard is always rendered, and isDirty is calculated before rendering */}
      <NavigationGuard when={isDirty} onSave={handleSave} onDiscard={handleDiscard} />
      <div className="flex-1 overflow-y-auto">
        <div className="p-8 max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">Data Customization</h1>
          <p className="text-gray-600 mb-8">Configure the properties of your demo account. Changes will regenerate all underlying data.</p>

          <Accordion type="multiple" defaultValue={['item-1', 'item-2', 'item-3', 'item-4', 'item-5']} className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-xl font-semibold">Account Settings</AccordionTrigger>
              <AccordionContent className="pt-4 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label>Region</Label>
                    <Select value={currentRegion} onValueChange={(value) => {
                      const region = REGIONS.find(r => r.value === value);
                      if (region) switchRegion(region.value, region.lang, region.fakerLocale);
                    }}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>{REGIONS.map(r => <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Industry</Label>
                    <Select value={currentAccountDetails.industry} onValueChange={switchIndustry}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>{INDUSTRIES.map(i => <SelectItem key={i} value={i}>{i}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label>Account</Label>
                  <Select value={currentAccount} onValueChange={setCurrentAccount}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{accounts.map(acc => <SelectItem key={acc} value={acc}>{acc}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg flex items-center gap-4">
                  <Avatar className="w-10 h-10"><AvatarImage src={currentUser?.avatar} /><AvatarFallback>{currentUser ? getInitials(currentUser.name) : '?'}</AvatarFallback></Avatar>
                  <div>
                    <p className="font-semibold">{currentUser?.name}</p>
                    <p className="text-sm text-gray-500">You are currently signed in as this user.</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="text-xl font-semibold">Licenses & Add-ons</AccordionTrigger>
              <AccordionContent className="pt-4 space-y-6">
                <div>
                  <Label htmlFor="license-name">License Name</Label>
                  <Input id="license-name" value={draftConfig.licenseName} onChange={e => setDraftConfig(p => ({ ...p, licenseName: e.target.value }))} />
                </div>
                <div className="space-y-4">
                  <Label>Customer Engagement Tier</Label>
                  <RadioGroup value={draftConfig.addons.customerEngagementTier} onValueChange={(v) => handleAddonToggle('customerEngagementTier', v)}>
                    <div className="flex items-center space-x-2"><RadioGroupItem value="none" id="ce-none" /><Label htmlFor="ce-none">None</Label></div>
                    <div className="flex items-center space-x-2"><RadioGroupItem value="standard" id="ce-standard" /><Label htmlFor="ce-standard">Standard</Label></div>
                    <div className="flex items-center space-x-2"><RadioGroupItem value="pro" id="ce-pro" /><Label htmlFor="ce-pro">Pro</Label></div>
                    <div className="flex items-center space-x-2"><RadioGroupItem value="contactCenter" id="ce-cc" /><Label htmlFor="ce-cc">Contact Center</Label></div>
                  </RadioGroup>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Label className="flex items-center gap-2"><Checkbox checked={draftConfig.addons.phone} onCheckedChange={v => handleAddonToggle('phone', !!v)} /> Phone</Label>
                  <Label className="flex items-center gap-2"><Checkbox checked={draftConfig.addons.meetings} onCheckedChange={v => handleAddonToggle('meetings', !!v)} /> Meetings</Label>
                  <Label className="flex items-center gap-2"><Checkbox checked={draftConfig.addons.webinars} onCheckedChange={v => handleAddonToggle('webinars', !!v)} /> Webinars</Label>
                  <Label className="flex items-center gap-2"><Checkbox checked={draftConfig.addons.attendantConsole} onCheckedChange={v => handleAddonToggle('attendantConsole', !!v)} /> Attendant Console</Label>
                  <Label className="flex items-center gap-2"><Checkbox checked={draftConfig.addons.advancedAnalytics} onCheckedChange={v => handleAddonToggle('advancedAnalytics', !!v)} /> Advanced Analytics</Label>
                  <Label className="flex items-center gap-2"><Checkbox checked={draftConfig.addons.aiReceptionist} onCheckedChange={v => handleAddonToggle('aiReceptionist', !!v)} /> AI Receptionist</Label>
                </div>
                <div>
                  <Label className="flex items-center gap-2"><Checkbox checked={draftConfig.addons.integrationsEnabled} onCheckedChange={v => handleAddonToggle('integrationsEnabled', !!v)} /> Integrations</Label>
                  {draftConfig.addons.integrationsEnabled && (
                    <RadioGroup value={draftConfig.addons.integrations} onValueChange={v => handleAddonToggle('integrations', v)} className="mt-2 pl-6">
                      <div className="flex items-center space-x-2"><RadioGroupItem value="Standard" id="int-std" /><Label htmlFor="int-std">Standard</Label></div>
                      <div className="flex items-center space-x-2"><RadioGroupItem value="Automotive" id="int-auto" /><Label htmlFor="int-auto">Automotive</Label></div>
                    </RadioGroup>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger className="text-xl font-semibold">Resource Configuration</AccordionTrigger>
              <AccordionContent className="pt-4 space-y-2">
                {ALL_RESOURCES.map(resource => (
                  <div key={resource} className="flex items-center justify-between p-3 border rounded-md">
                    <Label className="flex items-center gap-3">
                      <Checkbox checked={draftConfig.resourceConfig[resource]?.enabled ?? false} onCheckedChange={() => handleResourceToggle(resource)} />
                      {resource}
                    </Label>
                    <Link to={`/goto-workspace/resource-detail/${encodeURIComponent(resource)}`} className="text-sm text-blue-600 hover:underline">Configure</Link>
                  </div>
                ))}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger className="text-xl font-semibold">Role Configuration</AccordionTrigger>
              <AccordionContent className="pt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
                {ALL_ROLES.map(role => (
                  <Label key={role} className="flex items-center gap-2 p-3 border rounded-md">
                    <Checkbox checked={draftConfig.selectedRoles.includes(role)} onCheckedChange={() => handleRoleToggle(role)} />
                    {role}
                  </Label>
                ))}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger className="text-xl font-semibold">Data Engines</AccordionTrigger>
              <AccordionContent className="pt-4">
                <DataEnginesSection engineStates={engineStates} onStateChange={handleEngineStateChange} />
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
      {isDirty && <SaveChangesFooter onSave={handleSave} onDiscard={handleDiscard} />}
    </div>
  );
}