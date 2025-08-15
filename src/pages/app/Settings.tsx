import React from "react";
import { AppSettingsInspectorPanel } from "@/components/AppSettingsInspectorPanel";

const SettingsContent = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold mb-4">Calendar</h1>
    <p className="text-lg text-gray-600">Connect your calendar to see your upcoming meetings and get notifications when it's time. Reload your calendar at any time.</p>
  </div>
);

export default function AppSettings() {
  return (
    <div className="flex h-full min-h-0 w-full bg-white">
      <AppSettingsInspectorPanel />
      <div className="flex-1 min-w-0">
        <SettingsContent />
      </div>
    </div>
  );
}