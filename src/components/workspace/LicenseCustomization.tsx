import React from 'react';
import { CustomizationConfig } from '@/context/DataCustomizationContext';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

type LicenseCustomizationProps = {
  config: CustomizationConfig;
  onChange: (newConfig: CustomizationConfig) => void;
};

export function LicenseCustomization({ config, onChange }: LicenseCustomizationProps) {
  const handleAddonChange = (key: keyof CustomizationConfig['addons'], value: any) => {
    onChange({
      ...config,
      addons: {
        ...config.addons,
        [key]: value,
      },
    });
  };

  return (
    <section>
      <h2 className="text-xl font-semibold mb-3">License & Capability Customization</h2>
      <div className="p-4 border border-gray-200 rounded-lg space-y-6">
        <div>
          <Label htmlFor="licenseName" className="font-medium">License Name</Label>
          <Input
            id="licenseName"
            value={config.licenseName}
            onChange={(e) => onChange({ ...config, licenseName: e.target.value })}
            className="mt-1"
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="phone-enabled">Phone</Label>
            <Switch id="phone-enabled" checked={config.addons.phone} onCheckedChange={(checked) => handleAddonChange('phone', checked)} />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="meetings-enabled">Meetings</Label>
            <Switch id="meetings-enabled" checked={config.addons.meetings} onCheckedChange={(checked) => handleAddonChange('meetings', checked)} />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="webinars-enabled">Webinars</Label>
            <Switch id="webinars-enabled" checked={config.addons.webinars} onCheckedChange={(checked) => handleAddonChange('webinars', checked)} />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="attendant-console-enabled">Attendant Console</Label>
            <Switch id="attendant-console-enabled" checked={config.addons.attendantConsole} onCheckedChange={(checked) => handleAddonChange('attendantConsole', checked)} />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="advanced-analytics-enabled">Advanced Analytics</Label>
            <Switch id="advanced-analytics-enabled" checked={config.addons.advancedAnalytics} onCheckedChange={(checked) => handleAddonChange('advancedAnalytics', checked)} />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="ai-receptionist-enabled">AI Receptionist</Label>
            <Switch id="ai-receptionist-enabled" checked={config.addons.aiReceptionist} onCheckedChange={(checked) => handleAddonChange('aiReceptionist', checked)} />
          </div>
        </div>

        <div>
          <Label className="font-medium">Customer Engagement Tier</Label>
          <Select
            value={config.addons.customerEngagementTier}
            onValueChange={(value) => handleAddonChange('customerEngagementTier', value)}
          >
            <SelectTrigger className="mt-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              <SelectItem value="standard">Standard</SelectItem>
              <SelectItem value="pro">Pro</SelectItem>
              <SelectItem value="contactCenter">Contact Center</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <Label htmlFor="integrations-enabled">Integrations</Label>
            <Switch id="integrations-enabled" checked={config.addons.integrationsEnabled} onCheckedChange={(checked) => handleAddonChange('integrationsEnabled', checked)} />
          </div>
          {config.addons.integrationsEnabled && (
            <RadioGroup
              value={config.addons.integrations}
              onValueChange={(value) => handleAddonChange('integrations', value)}
              className="mt-2 pl-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Standard" id="standard-integrations" />
                <Label htmlFor="standard-integrations">Standard</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Automotive" id="automotive-integrations" />
                <Label htmlFor="automotive-integrations">Automotive</Label>
              </div>
            </RadioGroup>
          )}
        </div>
      </div>
    </section>
  );
}