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
import { useDataCustomization, ALL_ROLES, ALL_RESOURCES } from '@/context/DataCustomizationContext';

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

export function DataCustomizationStep() {
  const { data, switchRegion, switchIndustry, currentRegion } = useAccount();
  const { currentUser, switchUser } = useUser();
  const { draftConfig, setDraftConfig } = useDataCustomization();

  const [userSearch, setUserSearch] = useState('');
  const [userOpen, setUserOpen] = useState(false);
  const [regionOpen, setRegionOpen] = useState(false);
  const [industryOpen, setIndustryOpen] = useState(false);
  const [region, setRegion] = useState(currentRegion);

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

  const handleAddonChange = (addon: keyof typeof draftConfig.addons) => {
    setDraftConfig(prev => {
      const newAddons = { ...prev.addons };
      const currentValue = newAddons[addon];
      newAddons[addon] = !currentValue;

      // Mutual exclusivity logic
      if (addon === 'customerEngagementStandard' && !currentValue) {
        newAddons.customerEngagementPro = false;
        newAddons.contactCenterComplete = false;
      } else if (addon === 'customerEngagementPro' && !currentValue) {
        newAddons.customerEngagementStandard = false;
        newAddons.contactCenterComplete = false;
      } else if (addon === 'contactCenterComplete' && !currentValue) {
        newAddons.customerEngagementStandard = false;
        newAddons.customerEngagementPro = false;
      }

      return {
        ...prev,
        addons: newAddons,
      };
    });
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

  const selectedResourcesCount = Object.values(draftConfig.resourceConfig).filter(r => r.enabled).length;

  const fileInputRef = useRef<HTMLInputElement>(null);

  const getCurrentConfig = () => ({
    userId: currentUser?.id || null,
    region: currentRegion,
    industry: data.industry,
    ...draftConfig,
  });

  const applyConfig = (config: any) => {
    try {
      if (config.userId) switchUser(config.userId);
      const regionData = REGIONS.find(r => r.value === config.region);
      if (regionData) switchRegion(regionData.value, regionData.lang, regionData.fakerLocale);
      if (config.industry) switchIndustry(config.industry);
      
      setDraftConfig(prev => ({
        ...prev,
        licenseName: config.licenseName || prev.licenseName,
        addons: config.addons || prev.addons,
        resourceConfig: config.resourceConfig || prev.resourceConfig,
        selectedRoles: config.selectedRoles || prev.selectedRoles,
      }));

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
                <Checkbox id="phone" checked={draftConfig.addons.phone} onCheckedChange={() => handleAddonChange('phone')} />
                <Label htmlFor="phone" className="flex items-center">Phone</Label>
                <Link to="/goto-workspace/license-detail/Phone" className="ml-2 text-gray-400 hover:text-gray-600">
                  <Info className="w-4 h-4" />
                </Link>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="customer-engagement-standard" checked={draftConfig.addons.customerEngagementStandard} onCheckedChange={() => handleAddonChange('customerEngagementStandard')} />
                <Label htmlFor="customer-engagement-standard" className="flex items-center">Customer Engagement Standard</Label>
                <Link to="/goto-workspace/license-detail/Customer%20Engagement%20Standard" className="ml-2 text-gray-400 hover:text-gray-600">
                  <Info className="w-4 h-4" />
                </Link>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="customer-engagement-pro" checked={draftConfig.addons.customerEngagementPro} onCheckedChange={() => handleAddonChange('customerEngagementPro')} />
                <Label htmlFor="customer-engagement-pro" className="flex items-center">Customer Engagement Pro I CX</Label>
                <Link to="/goto-workspace/license-detail/Customer%20Engagement%20Pro" className="ml-2 text-gray-400 hover:text-gray-600">
                  <Info className="w-4 h-4" />
                </Link>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="contact-center-complete" checked={draftConfig.addons.contactCenterComplete} onCheckedChange={() => handleAddonChange('contactCenterComplete')} />
                <Label htmlFor="contact-center-complete" className="flex items-center">Contact Center Complete</Label>
                <Link to="/goto-workspace/license-detail/Contact%20Center%20Complete" className="ml-2 text-gray-400 hover:text-gray-600">
                  <Info className="w-4 h-4" />
                </Link>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="meetings" checked={draftConfig.addons.meetings} onCheckedChange={() => handleAddonChange('meetings')} />
                <Label htmlFor="meetings" className="flex items-center">Meetings</Label>
                <Link to="/goto-workspace/license-detail/Meetings" className="ml-2 text-gray-400 hover:text-gray-600">
                  <Info className="w-4 h-4" />
                </Link>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="webinars" checked={draftConfig.addons.webinars} onCheckedChange={() => handleAddonChange('webinars')} />
                <Label htmlFor="webinars" className="flex items-center">Webinars</Label>
                <Link to="/goto-workspace/license-detail/Webinars" className="ml-2 text-gray-400 hover:text-gray-600">
                  <Info className="w-4 h-4" />
                </Link>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="attendant-console" checked={draftConfig.addons.attendantConsole} onCheckedChange={() => handleAddonChange('attendantConsole')} />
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
                <Checkbox id="advanced-analytics" checked={draftConfig.addons.advancedAnalytics} onCheckedChange={() => handleAddonChange('advancedAnalytics')} />
                <Label htmlFor="advanced-analytics" className="flex items-center">Advanced Analytics</Label>
                <Link to="/goto-workspace/license-detail/Advanced%20Analytics" className="ml-2 text-gray-400 hover:text-gray-600">
                  <Info className="w-4 h-4" />
                </Link>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="ai-receptionist" checked={draftConfig.addons.aiReceptionist} onCheckedChange={() => handleAddonChange('aiReceptionist')} />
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
                    const ccDisabled = isCCRole && !draftConfig.addons.contactCenterComplete;
                    const ceDisabled = isCERole && !(draftConfig.addons.customerEngagementStandard || draftConfig.addons.customerEngagementPro);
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
          <Button variant="destructive" onClick={() => resetAccountDataWithConfig(draftConfig)}>Reset Data</Button>
        </div>
      </section>
    </div>
  );
}