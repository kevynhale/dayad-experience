import React, { useState, useMemo } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { WORKSPACE_INTEGRATIONS, INTEGRATION_CONFIGS, IntegrationConfigField } from "@/data/workspaceIntegrationsModel";
import { Button } from "@/components/ui/button";
import { ChevronRight, Loader2, Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

function getMockState(id: string) {
  try {
    const config = JSON.parse(localStorage.getItem("workspaceApiMockConfig") || "{}");
    return config[id] !== undefined ? !!config[id] : true;
  } catch {
    return true;
  }
}

function setMockState(id: string, value: boolean) {
  try {
    const config = JSON.parse(localStorage.getItem("workspaceApiMockConfig") || "{}");
    config[id] = value;
    localStorage.setItem("workspaceApiMockConfig", JSON.stringify(config));
  } catch {}
}

export default function IntegrationDetail() {
  const { integrationId } = useParams<{ integrationId: string }>();
  const navigate = useNavigate();
  const integration = WORKSPACE_INTEGRATIONS.find(i => i.id === integrationId);

  // Find configKey and config fields
  const configKey = integration?.configKey;
  const configFields: IntegrationConfigField[] = configKey && INTEGRATION_CONFIGS[configKey]?.fields
    ? INTEGRATION_CONFIGS[configKey].fields
    : [];

  // State for config values and dirty check
  const [config, setConfig] = useState<Record<string, any>>({});
  const [savedConfig, setSavedConfig] = useState<Record<string, any>>({});
  const [mock, setMock] = useState(() => getMockState(integrationId || ""));
  const [saving, setSaving] = useState(false);
  const isDirty = useMemo(() => JSON.stringify(config) !== JSON.stringify(savedConfig), [config, savedConfig]);

  if (!integration) {
    return (
      <div className="p-8">
        <div className="text-lg text-gray-500">Integration not found.</div>
        <Button className="mt-4" onClick={() => navigate('/goto-workspace/admin/integrations')}>
          Back to Integrations
        </Button>
      </div>
    );
  }

  // Save/discard handlers
  const handleSave = async () => {
    setSaving(true);
    // Simulate async save
    await new Promise(res => setTimeout(res, 1200));
    setSavedConfig(config);
    setSaving(false);
  };
  const handleDiscard = () => {
    setConfig(savedConfig);
  };

  // --- Slack multi-bot config logic ---
  const isSlack = configKey === "slack";
  const slackTokens: string[] = Array.isArray(config.bot_tokens)
    ? config.bot_tokens
    : (config.bot_token ? [config.bot_token] : []);

  function handleSlackTokenChange(idx: number, value: string) {
    const newTokens = [...slackTokens];
    newTokens[idx] = value;
    setConfig(prev => ({
      ...prev,
      bot_tokens: newTokens,
      bot_token: undefined, // Remove legacy single token
    }));
  }
  function handleAddSlackToken() {
    setConfig(prev => ({
      ...prev,
      bot_tokens: [...slackTokens, ""],
      bot_token: undefined,
    }));
  }
  function handleRemoveSlackToken(idx: number) {
    const newTokens = slackTokens.filter((_, i) => i !== idx);
    setConfig(prev => ({
      ...prev,
      bot_tokens: newTokens,
      bot_token: undefined,
    }));
  }

  // Responsive two-column flex form layout
  function renderConfigForm() {
    if (isSlack) {
      return (
        <form
          className="flex flex-col gap-6"
          onSubmit={async e => {
            e.preventDefault();
            await handleSave();
          }}
        >
          <div>
            <label className="block text-sm font-medium mb-1">
              Slack Bot/User Tokens
              <span className="text-red-500 ml-1">*</span>
            </label>
            <div className="text-xs text-gray-500 mb-2">
              You can add multiple Slack bot/user tokens. Each token connects a different Slack bot to your workspace.
            </div>
            <div className="space-y-3">
              {slackTokens.length === 0 && (
                <div className="text-gray-400 text-sm mb-2">No Slack bot tokens added yet.</div>
              )}
              {slackTokens.map((token, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <Input
                    type="password"
                    value={token}
                    onChange={e => handleSlackTokenChange(idx, e.target.value)}
                    placeholder="Enter Slack Bot/User Token"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="w-8 h-8"
                    onClick={() => handleRemoveSlackToken(idx)}
                    title="Remove this connection"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                className="mt-2"
                onClick={handleAddSlackToken}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add another Slack connection
              </Button>
            </div>
            <div className="text-xs text-gray-500 mt-2">
              Create a Slack App, enable OAuth & Permissions, and retrieve your Bot/User Token (starts with 'xoxb-' or 'xoxp-').
            </div>
          </div>
          <div>
            <Button type="submit" className="bg-black text-white hover:bg-gray-900" disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Connecting...
                </>
              ) : (
                "Connect"
              )}
            </Button>
          </div>
        </form>
      );
    }

    if (!configFields || configFields.length === 0) {
      return <div className="text-gray-500">No configuration required for this integration.</div>;
    }
    return (
      <form
        className="flex flex-wrap gap-x-8 gap-y-6"
        onSubmit={async e => {
          e.preventDefault();
          await handleSave();
        }}
      >
        {configFields.map(field => (
          <div key={field.name} className="w-full md:w-1/2">
            <label className="block text-sm font-medium mb-1" htmlFor={field.name}>
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <Input
              id={field.name}
              type={field.type === "password" ? "password" : "text"}
              value={config[field.name] || ""}
              onChange={e => setConfig(prev => ({ ...prev, [field.name]: e.target.value }))}
              placeholder={field.help}
              required={field.required}
              disabled={saving}
            />
            {field.help && (
              <div className="text-xs text-gray-500 mt-1">{field.help}</div>
            )}
          </div>
        ))}
        <div className="w-full mt-2">
          <Button type="submit" className="bg-black text-white hover:bg-gray-900" disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Connecting...
              </>
            ) : (
              "Connect"
            )}
          </Button>
        </div>
      </form>
    );
  }

  // --- Mock toggle container ---
  const handleMockToggle = (checked: boolean) => {
    setMock(checked);
    setMockState(integrationId || "", checked);
  };

  return (
    <div className="relative flex flex-col h-full bg-white">
      {/* Breadcrumbs */}
      <div className="flex items-center text-sm text-gray-500 px-8 pt-8 pb-2 gap-2">
        <Link to="/goto-workspace/admin/integrations" className="hover:underline">Integrations & APIs</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-black">{integration.name}</span>
      </div>
      {/* Top section */}
      <div className="flex items-center gap-4 px-8 pt-2 pb-8">
        <div className="w-16 h-16 flex items-center justify-center rounded-lg bg-gray-100">
          {integration.logo}
        </div>
        <div>
          <h1 className="text-3xl font-bold">{integration.name}</h1>
          <div className="text-base text-gray-500">{integration.status}</div>
        </div>
        <div className="flex-1" />
      </div>
      {/* Mock toggle container */}
      <div className="px-8 mb-6">
        <div className="flex items-center gap-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <Switch
            id="mock-toggle"
            checked={mock}
            onCheckedChange={handleMockToggle}
          />
          <label htmlFor="mock-toggle" className="font-medium text-base text-black">
            Mock mode
          </label>
          <span className="text-sm text-gray-700">
            When enabled, this integration/API will use mock data and not call the real service.
          </span>
        </div>
      </div>
      {/* Config box */}
      <div className="flex-1 flex flex-col px-8 pb-32">
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 w-full">
          <h2 className="text-xl font-semibold mb-4">Configuration</h2>
          <div>
            {renderConfigForm()}
          </div>
        </div>
      </div>
    </div>
  );
}