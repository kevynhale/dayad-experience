import React, { useState, useEffect, useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { testAiConnection, AiApiSettings, TestResult } from '@/lib/aiApi';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2 } from 'lucide-react';

const AI_SETTINGS_KEY = 'aiApiSettings';

export type ApiStatus = {
  state: 'loading' | 'success' | 'error' | 'idle';
  message: string;
};

export function AiSettings({ onStatusChange }: { onStatusChange: (status: ApiStatus) => void; }) {
  const [settings, setSettings] = useState<AiApiSettings>({
    apiKey: '',
    apiUrl: '',
    modelName: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const runTest = useCallback(async (settingsToTest: AiApiSettings) => {
    if (!settingsToTest.apiKey || !settingsToTest.apiUrl || !settingsToTest.modelName) {
      onStatusChange({ state: 'idle', message: "Configuration is incomplete." });
      return;
    }
    setIsLoading(true);
    onStatusChange({ state: 'loading', message: 'Testing...' });
    const result = await testAiConnection(settingsToTest);
    setIsLoading(false);
    if (result.success) {
      onStatusChange({ state: 'success', message: result.message });
      showSuccess("AI connection test successful!");
    } else {
      onStatusChange({ state: 'error', message: result.message });
      showError(`AI connection test failed: ${result.message}`);
    }
  }, [onStatusChange]);

  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem(AI_SETTINGS_KEY);
      if (savedSettings) {
        const parsedSettings = JSON.parse(savedSettings);
        setSettings(parsedSettings);
        runTest(parsedSettings);
      } else {
        onStatusChange({ state: 'idle', message: "No AI configuration found." });
      }
    } catch (error) {
      console.error("Failed to load AI settings from localStorage", error);
      onStatusChange({ state: 'error', message: "Could not load settings." });
    }
  }, [runTest, onStatusChange]);

  const handleSave = () => {
    localStorage.setItem(AI_SETTINGS_KEY, JSON.stringify(settings));
    runTest(settings);
  };

  const handleClear = () => {
    localStorage.removeItem(AI_SETTINGS_KEY);
    const clearedSettings = { apiKey: '', apiUrl: '', modelName: '' };
    setSettings(clearedSettings);
    onStatusChange({ state: 'idle', message: "Settings cleared." });
    showSuccess("AI settings have been cleared.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSettings(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-4">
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
      <div className="flex items-center justify-end pt-2">
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleClear}>Clear</Button>
          <Button onClick={handleSave} disabled={isLoading}>
            {isLoading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...</> : 'Save & Test'}
          </Button>
        </div>
      </div>
    </div>
  );
}