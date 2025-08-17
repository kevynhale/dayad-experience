import React from 'react';
import { Users, Slack, Code2, Brain, GitBranch, Link as LinkIcon } from 'lucide-react';

export type Integration = {
  id: string;
  name: string;
  logo: React.ReactNode;
  status: string;
  description: string;
  configKey: string;
};

export type IntegrationConfigField = {
  name: string;
  label: string;
  type: "text" | "password";
  required?: boolean;
  help?: string;
};

export type IntegrationConfig = {
  [key: string]: {
    fields: IntegrationConfigField[];
  };
};

export type WorkspaceApi = {
  id: string;
  name: string;
  logo: React.ReactNode;
  status: string;
  description: string;
  configurationSchema?: any;
};

// --- Example Integrations List ---
export const WORKSPACE_INTEGRATIONS: Integration[] = [
  {
    id: "slack",
    name: "Slack",
    logo: <Slack className="w-8 h-8 text-[#611f69]" />,
    status: "Active",
    description: "Connect your Slack workspace to receive notifications and automate workflows.",
    configKey: "slack",
  },
  {
    id: "salesforce",
    name: "Salesforce",
    logo: <GitBranch className="w-8 h-8 text-[#00A1E0]" />,
    status: "Active",
    description: "Sync contacts and leads with Salesforce CRM.",
    configKey: "salesforce",
  },
  {
    id: "github",
    name: "GitHub",
    logo: <Code2 className="w-8 h-8 text-[#333]" />,
    status: "Active",
    description: "Integrate with GitHub for code and issue tracking.",
    configKey: "github",
  },
  {
    id: "zapier",
    name: "Zapier",
    logo: <Brain className="w-8 h-8 text-[#FF4A00]" />,
    status: "Active",
    description: "Automate tasks by connecting with thousands of apps via Zapier.",
    configKey: "zapier",
  },
];

export const INTEGRATION_CONFIGS: IntegrationConfig = {
  slack: {
    fields: [
      { name: "bot_token", label: "Bot Token", type: "password", required: true, help: "Your Slack bot token (starts with xoxb-...)" },
    ],
  },
  salesforce: {
    fields: [
      { name: "client_id", label: "Client ID", type: "text", required: true },
      { name: "client_secret", label: "Client Secret", type: "password", required: true },
    ],
  },
  github: {
    fields: [
      { name: "access_token", label: "Access Token", type: "password", required: true },
    ],
  },
  zapier: {
    fields: [
      { name: "api_key", label: "API Key", type: "password", required: true },
    ],
  },
};

// --- Static APIs List ---
export const WORKSPACE_APIS: WorkspaceApi[] = [
  {
    id: "api-users",
    name: "Users",
    logo: <Users className="w-8 h-8 text-[#2563eb]" />,
    status: "Active",
    description: "Programmatic access to user data and management.",
    configurationSchema: [
      { key: "accessToken", label: "Access Token", type: "string", required: true, helpText: "API access token." },
    ],
  },
  {
    id: "api-integrations",
    name: "Integrations",
    logo: <LinkIcon className="w-8 h-8 text-[#1b8756]" />,
    status: "Active",
    description: "API for managing integration connections (connect/disconnect, list connection state).",
    configurationSchema: [
      { key: "accessToken", label: "Access Token", type: "string", required: true, helpText: "API access token." },
    ],
  },
  {
    id: "api-configs",
    name: "API Configs",
    logo: <Code2 className="w-8 h-8 text-orange-500" />,
    status: "Active",
    description: "Manage and retrieve API configuration settings.",
    configurationSchema: [
      { key: "accessToken", label: "Access Token", type: "string", required: true, helpText: "API access token." },
    ],
  },
  {
    id: "api-authentication",
    name: "Authentication",
    logo: <Brain className="w-8 h-8 text-purple-500" />,
    status: "Active",
    description: "Authentication and authorization for your workspace APIs.",
    configurationSchema: [
      { key: "clientId", label: "Client ID", type: "string", required: true, helpText: "OAuth client ID." },
      { key: "clientSecret", label: "Client Secret", type: "string", required: true, helpText: "OAuth client secret." },
    ],
  },
];