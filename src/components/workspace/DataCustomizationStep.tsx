import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Check, ChevronsUpDown } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { useAccount } from '@/context/AccountContext';
import { useUser } from '@/context/UserContext';
import { INDUSTRIES } from '@/data/generateDemoData';
import { REGIONS } from '@/pages/GoToWorkspace';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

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
  });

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
            <h3 className="font-medium mb-3">Account License</h3>
            <RadioGroup value={license} onValueChange={setLicense} className="space-y-2">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="GTC Standard" id="gtc" />
                <Label htmlFor="gtc">GTC Standard</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="CCaaS" id="ccaas" />
                <Label htmlFor="ccaas">CCaaS</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="p-4 border border-gray-200 rounded-lg">
            <h3 className="font-medium mb-3">Add-ons</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Checkbox
                    id="customer-engagement"
                    checked={customerEngagementEnabled}
                    onCheckedChange={(checked) => setCustomerEngagementEnabled(Boolean(checked))}
                  />
                  <Label htmlFor="customer-engagement" className="text-sm font-medium text-gray-700">Customer Engagement</Label>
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
                  <Label htmlFor="advanced-analytics">Advanced Analytics</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="ai-receptionist" checked={addons.aiReceptionist} onCheckedChange={() => handleAddonChange('aiReceptionist')} />
                  <Label htmlFor="ai-receptionist">AI Receptionist</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="integrations-bundle" checked={addons.integrationsBundle} onCheckedChange={() => handleAddonChange('integrationsBundle')} />
                  <Label htmlFor="integrations-bundle">Integrations Bundle</Label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3">Global Actions</h2>
        <div className="p-4 border border-gray-200 rounded-lg flex items-center justify-between">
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