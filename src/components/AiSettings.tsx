import React, { useState, useEffect, useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { testAiConnection, AiApiSettings, TestResult } from '@/lib/aiApi';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2 } from 'lucide-react';

const AI_SETTINGS_KEY = 'aiApiSettings';

export function AiSettings() {
  const [settings, setSettings] = useState<AiApiSettings>({
    apiKey: '',
    apiUrl: '',
    modelName: '',
  });
  const [testStatus, setTestStatus] = useState<TestResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const runTest = useCallback(async (settingsToTest: AiApiSettings) => {
    if (!settingsToTest.apiKey || !settingsToTest.apiUrl || !settingsToTest.modelName) {
      setTestStatus({ success: false, message: "Configuration is incomplete. Please fill all fields." });
      return;
    }
    setIsLoading(true);
    const result = await testAiConnection(settingsToTest);
    setTestStatus(result);
    setIsLoading(false);
    if (result.success) {
      showSuccess("AI connection test successful!");
    } else {
      showError(`AI connection test failed: ${result.message}`);
    }
  }, []);

  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem(AI_SETTINGS_KEY);
      if (savedSettings) {
        const parsedSettings = JSON.parse(savedSettings);
        setSettings(parsedSettings);
        runTest(parsedSettings);
      } else {
        setTestStatus({ success: false, message: "No AI configuration found. Please enter your settings." });
      }
    } catch (error) {
      console.error("Failed to load AI settings from localStorage", error);
      setTestStatus({ success: false, message: "Could not load settings." });
    }
  }, [runTest]);

  const handleSave = () => {
    localStorage.setItem(AI_SETTINGS_KEY, JSON.stringify(settings));
    runTest(settings);
  };

  const handleClear = () => {
    localStorage.removeItem(AI_SETTINGS_KEY);
    const clearedSettings = { apiKey: '', apiUrl: '', modelName: '' };
    setSettings(clearedSettings);
    setTestStatus({ success: false, message: "Settings cleared." });
    showSuccess("AI settings have been cleared.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSettings(prev => ({ ...prev, [name]: value }));
  };

  const getStatusColor = () => {
    if (!testStatus) return 'text-gray-500';
    return testStatus.success ? 'text-green-600' : 'text-red-600';
  };

  return (
    <section>
      <h2 className="text-xl font-semibold mb-3">AI Provider Configuration</h2>
      <div className="p-4 border border-gray-200 rounded-lg space-y-4">
        <div>
          <label htmlFor="apiKey" className="block text-sm font-medium mb-1">API Key</label>
          <Input
            id="apiKey"
            name="apiKey"
            type="password"
            placeholder="Enter your AI provider API key"
            value={settings.apiKey}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="apiUrl" className="block text-sm font-medium mb-1">API Endpoint URL</label>
          <Input
            id="apiUrl"
            name="apiUrl"
            type="url"
            placeholder="e.g., https://api.expertcity.com/v1/chat/completions"
            value={settings.apiUrl}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="modelName" className="block text-sm font-medium mb-1">Model Name</label>
          <Input
            id="modelName"
            name="modelName"
            type="text"
            placeholder="e.g., gpt-4-turbo"
            value={settings.modelName}
            onChange={handleChange}
          />
        </div>
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Status:</span>
            {isLoading ? (
              <div className="flex items-center gap-2 text-gray-500">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Testing...</span>
              </div>
            ) : (
              <span className={`text-sm font-semibold ${getStatusColor()}`}>
                {testStatus?.message || 'Not tested.'}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleClear}>Clear</Button>
            <Button onClick={handleSave} disabled={isLoading}>
              {isLoading ? 'Saving...' : 'Save & Test'}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}