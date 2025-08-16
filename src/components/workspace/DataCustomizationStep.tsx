import React, { useState, useMemo, useRef } from 'react';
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
import { showSuccess, showError } from '@/utils/toast';

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

const ALL_RESOURCES = ['Inbox', 'Shared Voicemail Box', 'Ring Group', 'Call Queue', 'Meetings'];
const ALL_ROLES = ['Super Admin', 'Admin', 'CC Admin', 'Agent', 'Supervisor', 'Employee', 'Manager'];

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

export function DataCustomizationStep() {
  const { data, resetAccountData, switchRegion, switchIndustry, currentRegion } = useAccount();
  const { currentUser, switchUser } = useUser();
  const [userSearch, setUserSearch] = useState('');
  const [userOpen, setUserOpen] = useState(false);
  const [regionOpen, setRegionOpen] = useState(false);
  const [industryOpen, setIndustryOpen] = useState(false);
  const [region, setRegion] = useState(currentRegion);

  const [license, setLicense] = useState('CCaaS');
  const [customerEngagementEnabled, setCustomerEngagementEnabled] = useState(true);
  const [customerEngagement, setCustomerEngagement] = useState('CX');
  const [addons, setAddons] = useState({
    advancedAnalytics: true,
    aiReceptionist: true,
    integrationsBundle: true,
    webinars: true,
    meetings: true,
  });

  const [resourceConfig, setResourceConfig] = useState(initialResourceConfig);
  const [selectedRoles, setSelectedRoles] = useState<string[]>(ALL_ROLES);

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

  const handleAddonChange = (addon: keyof typeof addons) => {
    setAddons(prev => ({ ...prev, [addon]: !prev[addon] }));
  };

  const handleRoleToggle = (role: string) => {
    setSelectedRoles(prev =>
      prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]
    );
  };

  const selectedResourcesCount = Object.values(resourceConfig).filter(r => r.enabled).length;

  const handleInboxRangeChange = (key: 'min' | 'max', value: string) => {
    const num = parseInt(value, 10);
    if (!isNaN(num) && num >= 0) {
      setResourceConfig(prev => {
        const inboxConfig = prev['Inbox'] || { enabled: true, userConfig: true, min: 3, max: 7 };
        return {
          ...prev,
          'Inbox': { ...inboxConfig, [key]: num }
        };
      });
    }
  };

  // --- Configuration Management ---
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getCurrentConfig = () => ({
    userId: currentUser?.id || null,
    region: currentRegion,
    industry: data.industry,
    license,
    customerEngagementEnabled,
    customerEngagement,
    addons,
    resourceConfig,
    selectedRoles,
  });

  const applyConfig = (config: any) => {
    try {
      if (config.userId) switchUser(config.userId);
      const regionData = REGIONS.find(r => r.value === config.region);
      if (regionData) switchRegion(regionData.value, regionData.lang, regionData.fakerLocale);
      if (config.industry) switchIndustry(config.industry);
      if (config.license) setLicense(config.license);
      if (typeof config.customerEngagementEnabled === 'boolean') setCustomerEngagementEnabled(config.customerEngagementEnabled);
      if (config.customerEngagement) setCustomerEngagement(config.customerEngagement);
      if (config.addons) setAddons(config.addons);
      if (config.resourceConfig) setResourceConfig(config.resourceConfig);
      if (config.selectedRoles) setSelectedRoles(config.selectedRoles);
      showSuccess("Configuration loaded successfully!");
    } catch (error) {
      showError("Failed to apply configuration. The file might be invalid.");
      console.error("Error applying config:", error);
    }
  };

  const handleDownload = () => {
    const config = getCurrentConfig();
    const json = JSON.stringify(config, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'goto_demo_config.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result;
        if (typeof content === 'string') {
          const newConfig = JSON.parse(content);
          applyConfig(newConfig);
        }
      } catch (error) {
        showError("Failed to read or parse the configuration file.");
      }
    };
    reader.readAsText(file);
    // Reset file input to allow uploading the same file again
    event.target.value = '';
  };

  return (
    <div className="p-8 space-y-10">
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center mb-3">
              <h3 className="font-medium">Account License</h3>
              <Link to="/license-detail/GTC%20Standard" className="ml-2 text-gray-400 hover:text-gray-600">
                <Info className="w-4 h-4" />
              </Link>
            </div>
            <RadioGroup value={license} onValueChange={setLicense} className="space-y-2">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="GTC Standard" id="gtc" />
                <Label htmlFor="gtc" className="flex items-center">GTC Standard</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="CCaaS" id="ccaas" />
                <Label htmlFor="ccaas" className="flex items-center">CCaaS</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center mb-3">
              <h3 className="font-medium">Add-ons</h3>
              <Link to="/license-detail/Customer%20Engagement" className="ml-2 text-gray-400 hover:text-gray-600">
                <Info className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Checkbox
                    id="customer-engagement"
                    checked={customerEngagementEnabled}
                    onCheckedChange={(checked) => setCustomerEngagementEnabled(Boolean(checked))}
                  />
                  <Label htmlFor="customer-engagement" className="text-sm font-medium text-gray-700 flex items-center">Customer Engagement</Label>
                </div>
                {customerEngagementEnabled && (
                  <RadioGroup value={customerEngagement} onValueChange={setCustomerEngagement} className="space-y-2 pl-6">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Standard" id="ce-standard" />
                      <Label htmlFor="ce-standard">Customer Engagement Standard</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="CX" id="ce-cx" />
                      <Label htmlFor="ce-cx">Customer Engagement Pro I CX</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Automotive" id="ce-auto" />
                      <Label htmlFor="ce-auto">CX Automotive</Label>
                    </div>
                  </RadioGroup>
                )}
              </div>
              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="advanced-analytics" checked={addons.advancedAnalytics} onCheckedChange={() => handleAddonChange('advancedAnalytics')} />
                  <Label htmlFor="advanced-analytics" className="flex items-center">Advanced Analytics</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="ai-receptionist" checked={addons.aiReceptionist} onCheckedChange={() => handleAddonChange('aiReceptionist')} />
                  <Label htmlFor="ai-receptionist" className="flex items-center">AI Receptionist</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="integrations-bundle" checked={addons.integrationsBundle} onCheckedChange={() => handleAddonChange('integrationsBundle')} />
                  <Label htmlFor="integrations-bundle" className="flex items-center">Integrations Bundle</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="webinars" checked={addons.webinars} onCheckedChange={() => handleAddonChange('webinars')} />
                  <Label htmlFor="webinars" className="flex items-center">Webinars</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="meetings" checked={addons.meetings} onCheckedChange={() => handleAddonChange('meetings')} />
                  <Label htmlFor="meetings" className="flex items-center">Meetings</Label>
                </div>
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
              <Link to="/resource-detail/Inbox" className="ml-2 text-gray-400 hover:text-gray-600">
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
                          checked={resourceConfig[resource].enabled}
                          onCheckedChange={(checked) => setResourceConfig(prev => ({ ...prev, [resource]: { ...prev[resource], enabled: Boolean(checked) } }))}
                        />
                        {resource}
                      </Label>
                      {resourceConfig[resource].enabled && (
                        <div className="pl-6 mt-2 space-y-2 text-sm">
                          <Label className="flex items-center gap-2 text-gray-600">
                            <Checkbox checked={true} disabled />
                            Account setup
                          </Label>
                          {resource === 'Inbox' && (
                            <div className="pl-6 mt-2 space-y-2 text-sm">
                              <Label className="text-xs text-gray-500">Number of inboxes to create</Label>
                              <div className="flex items-center gap-2">
                                <Input
                                  type="number"
                                  className="w-16 h-8"
                                  placeholder="Min"
                                  value={resourceConfig['Inbox']?.min || ''}
                                  onChange={(e) => handleInboxRangeChange('min', e.target.value)}
                                />
                                <span>-</span>
                                <Input
                                  type="number"
                                  className="w-16 h-8"
                                  placeholder="Max"
                                  value={resourceConfig['Inbox']?.max || ''}
                                  onChange={(e) => handleInboxRangeChange('max', e.target.value)}
                                />
                              </div>
                            </div>
                          )}
                          <Label className="flex items-center gap-2">
                            <Checkbox
                              checked={resourceConfig[resource].userConfig}
                              onCheckedChange={(checked) => setResourceConfig(prev => ({ ...prev, [resource]: { ...prev[resource], userConfig: Boolean(checked) } }))}
                            />
                            Selected user configuration
                          </Label>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center mb-3">
              <h3 className="font-medium">Roles</h3>
              <Link to="/role-detail/Super%20Admin" className="ml-2 text-gray-400 hover:text-gray-600">
                <Info className="w-4 h-4" />
              </Link>
            </div>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full justify-between">
                  {selectedRoles.length === ALL_ROLES.length ? 'All Roles' : `${selectedRoles.length} selected`}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[--radix-popover-trigger-width] p-0 z-[210]">
                <div className="p-2 space-y-1">
                  {ALL_ROLES.map(role => {
                    const isCCRole = ['CC Admin', 'Agent', 'Supervisor'].includes(role);
                    const isCERole = ['Employee', 'Manager'].includes(role);
                    const ccDisabled = isCCRole && license !== 'CCaaS';
                    const ceDisabled = isCERole && !customerEngagementEnabled;
                    const disabled = ccDisabled || ceDisabled;
                    
                    const tooltipContent = ccDisabled ? "Requires CCaaS License" : ceDisabled ? "Requires Customer Engagement Add-on" : null;

                    const item = (
                      <Label className={`flex items-center gap-2 p-2 rounded-md ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}`}>
                        <Checkbox
                          checked={selectedRoles.includes(role)}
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
        <h2 className="text-xl font-semibold mb-3">Global Actions</h2>
        <div className="p-4 border border-gray-200 rounded-lg flex items-center justify-between">
          <div>
            <h3 className="font-medium">Configuration Management</h3>
            <p className="text-sm text-gray-500">Save or load your demo data configuration.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleDownload}>Download Config</Button>
            <Button variant="outline" onClick={() => fileInputRef.current?.click()}>Upload Config</Button>
            <input type="file" ref={fileInputRef} onChange={handleUpload} accept=".json" className="hidden" />
          </div>
        </div>
        <div className="p-4 border border-gray-200 rounded-lg flex items-center justify-between mt-4">
          <div>
            <h3 className="font-medium">Reset All Data</h3>
            <p className="text-sm text-gray-500">Reloads the application and generates a fresh set of demo data for the current account.</p>
          </div>
          <Button variant="destructive" onClick={resetAccountData}>Reset Data</Button>
        </div>
      </section>
    </div>
  );
}