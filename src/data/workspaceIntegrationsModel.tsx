import React from 'react';
import { Users, Slack, Code2, Brain, GitBranch, Link as LinkIcon } from 'lucide-react';

// ... (SVGs and other code unchanged)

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

export const WORKSPACE_INTEGRATIONS: Integration[] = [
  // ... (unchanged)
];

// --- Integration Config Fields ---
export const INTEGRATION_CONFIGS: IntegrationConfig = {
  // ... (unchanged)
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