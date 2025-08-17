import React, { useState, useEffect } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X, ChevronRight, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { testAiConnection, AiApiSettings } from "@/lib/aiApi";

type Integration = {
  id: string;
  name: string;
  description: string;
  logo: React.ReactNode;
};

type IntegrationDetailModalProps = {
  open: boolean;
  onClose: () => void;
  integration: Integration | null;
};

const AI_SETTINGS_KEY = "aiApiSettings";

export function IntegrationDetailModal({ open, onClose, integration }: IntegrationDetailModalProps) {
  const [settings, setSettings] = useState<AiApiSettings>({
    apiKey: "",
    apiUrl: "",
    modelName: "",
  });
  const [testStatus, setTestStatus] = useState<null | { state: "idle" | "loading" | "success" | "error"; message: string }>({ state: "idle", message: "" });

  useEffect(() => {
    if (integration?.id === "ai-provider") {
      try {
        const saved = localStorage.getItem(AI_SETTINGS_KEY);
        if (saved) setSettings(JSON.parse(saved));
      } catch {}
    }
  }, [integration]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSettings(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    localStorage.setItem(AI_SETTINGS_KEY, JSON.stringify(settings));
    setTestStatus({ state: "loading", message: "Testing connection..." });
    const result = await testAiConnection(settings);
    if (result.success) {
      setTestStatus({ state: "success", message: "Connection successful!" });
    } else {
      setTestStatus({ state: "error", message: result.message });
    }
  };

  if (!integration) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="max-w-2xl w-full p-0 overflow-hidden"
        style={{
          maxHeight: 'calc(100vh - 100px)',
          minHeight: 'calc(60vh)',
          minWidth: '420px',
          width: '100%',
        }}
      >
        <div className="flex flex-col h-full">
          {/* Header with breadcrumbs */}
          <div className="flex items-center justify-between px-8 pt-6 pb-4 border-b" style={{ position: 'sticky', top: 0, background: '#fff', zIndex: 10 }}>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>User Settings</span>
              <ChevronRight className="w-4 h-4" />
              <span>Integrations</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-black font-semibold">{integration.name}</span>
            </div>
            <button className="ml-2 p-1 rounded hover:bg-gray-100" aria-label="Close" onClick={onClose}>
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>
          <div className="flex-1 min-h-0 p-10 overflow-y-auto">
            <div className="flex items-center gap-4 mb-6">
              {integration.logo}
              <div>
                <h2 className="text-2xl font-bold">{integration.name}</h2>
                <div className="text-base text-gray-500">{integration.description}</div>
              </div>
            </div>
            {integration.id === "ai-provider" ? (
              <form
                className="space-y-6 max-w-lg"
                onSubmit={e => {
                  e.preventDefault();
                  handleSave();
                }}
              >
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
                <div className="flex items-center gap-2">
                  <Button type="submit" disabled={testStatus?.state === "loading"}>
                    {testStatus?.state === "loading" ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                    Save & Test Connection
                  </Button>
                  {testStatus?.state === "success" && (
                    <span className="text-green-700 font-medium">{testStatus.message}</span>
                  )}
                  {testStatus?.state === "error" && (
                    <span className="text-red-600 font-medium">{testStatus.message}</span>
                  )}
                  {testStatus?.state === "loading" && (
                    <span className="text-gray-500">{testStatus.message}</span>
                  )}
                </div>
              </form>
            ) : (
              <div className="text-gray-500">Outlook integration configuration coming soon.</div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}