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