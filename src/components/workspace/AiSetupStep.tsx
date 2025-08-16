import React from 'react';
import { AiSettings } from '@/components/AiSettings';

export function AiSetupStep() {
  return (
    <div className="p-8">
      <h2 className="text-xl font-semibold mb-2">AI Setup</h2>
      <p className="text-gray-600 mb-6">
        Configure your AI provider settings to enable features like session analysis and automated assistance.
      </p>
      <AiSettings />
    </div>
  );
}