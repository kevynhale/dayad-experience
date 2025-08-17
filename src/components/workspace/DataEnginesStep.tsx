import React from 'react';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';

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

type DataEnginesStepProps = {
  engineStates: EngineStates;
  onStateChange: (key: string, value: { enabled: boolean; interval: number }) => void;
};

export function DataEnginesStep({ engineStates, onStateChange }: DataEnginesStepProps) {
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