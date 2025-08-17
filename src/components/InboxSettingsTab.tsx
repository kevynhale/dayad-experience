import React, { useState, useEffect } from 'react';
import { StyledSwitch } from '@/components/ui/StyledSwitch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Info } from 'lucide-react';
import { useAccount } from '@/context/AccountContext';

type Inbox = any; // (Type omitted for brevity)

const SettingsRow = ({ title, description, checked, onCheckedChange, disabled, info, beta }) => (
  <div className="flex items-start justify-between py-4">
    <div className="pr-8">
      <div className="flex items-center">
        <h3 className="font-medium text-black">{title}</h3>
        {beta && <span className="ml-2 text-xs bg-blue-100 text-blue-700 font-semibold px-2 py-0.5 rounded-full">Beta</span>}
      </div>
      <p className="text-sm text-gray-600 mt-1">{description}</p>
      {info && (
        <div className="mt-2 flex items-start gap-2 bg-gray-50 p-3 rounded-md text-sm">
          <Info className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
          <span>{info}</span>
        </div>
      )}
    </div>
    <StyledSwitch checked={checked} onCheckedChange={onCheckedChange} disabled={disabled} />
  </div>
);

export function InboxSettingsTab({ inbox, setInboxes }: { inbox: Inbox; setInboxes: (fn: (prev: Inbox[]) => Inbox[]) => void }) {
  const [draftSettings, setDraftSettings] = useState(inbox.settings);
  const { data } = useAccount();
  const chatAssistants = data.chatAssistants || [];

  useEffect(() => {
    setDraftSettings(inbox.settings);
  }, [inbox]);

  const isDirty = JSON.stringify(draftSettings) !== JSON.stringify(inbox.settings);

  const handleSave = () => {
    setInboxes(prev => prev.map(i => i.id === inbox.id ? { ...i, settings: draftSettings } : i));
  };

  const handleDiscard = () => {
    setDraftSettings(inbox.settings);
  };

  const handleChange = (section: keyof typeof draftSettings, key: string, value: any) => {
    setDraftSettings(prev => ({
      ...prev,
      [section]: {
        // @ts-ignore
        ...prev[section],
        [key]: value,
      },
    }));
  };

  return (
    <div className="relative flex-1 flex flex-col">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto py-6">
          {/* ...settings sections unchanged... */}
        </div>
      </div>
      {/* SaveChangesFooter removed: this is not a workspace component */}
    </div>
  );
}