import React, { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { showSuccess } from '@/utils/toast';

const ENGINES = [
  {
    key: 'inbox',
    name: 'Inbox Engine',
    description: 'Simulates incoming and outgoing conversations across various channels like SMS, email, and webchat. It intelligently assigns conversations to team members and generates realistic message threads based on inbox type (e.g., Sales, Support).',
    defaultInterval: 15000,
  },
  {
    key: 'calls',
    name: 'Call Simulation Engine',
    description: 'Generates a history of incoming, outgoing, and missed calls. It also simulates live call events, such as an incoming call notification appearing in the app, to test real-time telephony features.',
    defaultInterval: 15000,
  },
  {
    key: 'user_status',
    name: 'User Status Engine',
    description: 'Periodically updates the online status of various users in the account to simulate a live team environment. This helps in testing presence indicators and user availability features.',
    defaultInterval: 2000,
  },
];

type DataEnginesStepProps = {
  onDirtyChange: (isDirty: boolean) => void;
};

export const DataEnginesStep = forwardRef<{ handleSave: () => void }, DataEnginesStepProps>(({ onDirtyChange }, ref) => {
  const [engineStates, setEngineStates] = useState(() => {
    try {
      const saved = localStorage.getItem('demoEngineStates');
      if (saved) return JSON.parse(saved);
    } catch (error) { console.error(error); }
    const initialState: Record<string, { enabled: boolean; interval: number }> = {};
    ENGINES.forEach(engine => {
      initialState[engine.key] = { enabled: true, interval: engine.defaultInterval };
    });
    return initialState;
  });

  const [initialEngineStates, setInitialEngineStates] = useState(engineStates);

  useEffect(() => {
    onDirtyChange(JSON.stringify(engineStates) !== JSON.stringify(initialEngineStates));
  }, [engineStates, initialEngineStates, onDirtyChange]);

  useImperativeHandle(ref, () => ({
    handleSave() {
      try {
        const newStates = JSON.stringify(engineStates);
        localStorage.setItem('demoEngineStates', newStates);
        window.dispatchEvent(new StorageEvent('storage', {
          key: 'demoEngineStates',
          newValue: newStates,
          oldValue: JSON.stringify(initialEngineStates),
          storageArea: localStorage,
        }));
        setInitialEngineStates(engineStates);
        showSuccess("Settings saved successfully!");
      } catch (error) {
        console.error("Failed to save engine states to localStorage", error);
      }
    }
  }));

  const handleEngineToggle = (key: string) => {
    setEngineStates(prev => ({
      ...prev,
      [key]: { ...prev[key], enabled: !prev[key].enabled },
    }));
  };

  const handleIntervalChange = (key: string, value: string) => {
    const interval = parseInt(value, 10);
    if (!isNaN(interval)) {
      setEngineStates(prev => ({
        ...prev,
        [key]: { ...prev[key], interval },
      }));
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-xl font-semibold mb-2">Data Simulation Engines</h2>
      <p className="text-gray-600 mb-6">
        Enable or disable real-time data simulation engines. These engines create dynamic, realistic activity in the application.
      </p>
      <div className="space-y-4">
        {ENGINES.map(engine => (
          <div key={engine.key} className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-medium">{engine.name}</h3>
                <p className="text-sm text-gray-500 max-w-md mt-1">{engine.description}</p>
              </div>
              <Switch
                checked={engineStates[engine.key].enabled}
                onCheckedChange={() => handleEngineToggle(engine.key)}
              />
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <label className="flex items-center gap-3">
                <span className="text-sm font-medium">Run interval (ms):</span>
                <Input
                  type="number"
                  value={engineStates[engine.key].interval}
                  onChange={(e) => handleIntervalChange(engine.key, e.target.value)}
                  className="w-32"
                  disabled={!engineStates[engine.key].enabled}
                />
              </label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});