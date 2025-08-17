import React from 'react';
import { CustomizationConfig, ALL_RESOURCES } from '@/context/DataCustomizationContext';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

type ResourceCustomizationProps = {
  config: CustomizationConfig;
  onChange: (newConfig: CustomizationConfig) => void;
};

export function ResourceCustomization({ config, onChange }: ResourceCustomizationProps) {
  const handleResourceChange = (resourceName: string, key: string, value: any) => {
    onChange({
      ...config,
      resourceConfig: {
        ...config.resourceConfig,
        [resourceName]: {
          ...config.resourceConfig[resourceName],
          [key]: value,
        },
      },
    });
  };

  const handleRangeChange = (resourceName: string, rangeKey: 'userRange' | 'channelRange', bound: 'min' | 'max', value: string) => {
    const num = parseInt(value, 10);
    if (!isNaN(num) && num >= 0) {
      onChange({
        ...config,
        resourceConfig: {
          ...config.resourceConfig,
          [resourceName]: {
            ...config.resourceConfig[resourceName],
            [rangeKey]: {
              ...config.resourceConfig[resourceName][rangeKey],
              [bound]: num,
            },
          },
        },
      });
    }
  };

  return (
    <section>
      <h2 className="text-xl font-semibold mb-3">Resource Customization</h2>
      <div className="space-y-4">
        {ALL_RESOURCES.map(resourceName => (
          <div key={resourceName} className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between">
              <Label htmlFor={`${resourceName}-enabled`} className="font-medium">{resourceName}</Label>
              <Switch
                id={`${resourceName}-enabled`}
                checked={config.resourceConfig[resourceName]?.enabled ?? true}
                onCheckedChange={(checked) => handleResourceChange(resourceName, 'enabled', checked)}
              />
            </div>
            {resourceName === 'Inbox' && config.resourceConfig[resourceName]?.enabled && (
              <div className="mt-4 pt-4 border-t border-gray-100 space-y-4">
                <div>
                  <Label className="text-sm">Number of inboxes</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Input
                      type="number"
                      placeholder="Min"
                      className="w-24"
                      value={config.resourceConfig[resourceName]?.min || ''}
                      onChange={(e) => handleResourceChange(resourceName, 'min', parseInt(e.target.value, 10))}
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      className="w-24"
                      value={config.resourceConfig[resourceName]?.max || ''}
                      onChange={(e) => handleResourceChange(resourceName, 'max', parseInt(e.target.value, 10))}
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-sm">Users per inbox</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Input
                      type="number"
                      placeholder="Min"
                      className="w-24"
                      value={config.resourceConfig[resourceName]?.userRange?.min || ''}
                      onChange={(e) => handleRangeChange(resourceName, 'userRange', 'min', e.target.value)}
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      className="w-24"
                      value={config.resourceConfig[resourceName]?.userRange?.max || ''}
                      onChange={(e) => handleRangeChange(resourceName, 'userRange', 'max', e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-sm">Channels per inbox</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <Input
                      type="number"
                      placeholder="Min"
                      className="w-24"
                      value={config.resourceConfig[resourceName]?.channelRange?.min || ''}
                      onChange={(e) => handleRangeChange(resourceName, 'channelRange', 'min', e.target.value)}
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      className="w-24"
                      value={config.resourceConfig[resourceName]?.channelRange?.max || ''}
                      onChange={(e) => handleRangeChange(resourceName, 'channelRange', 'max', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}