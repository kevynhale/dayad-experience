import { faker } from '@faker-js/faker';
import { Users } from 'lucide-react';
import React from 'react';

// Example Integration type
export type Integration = {
  id: string;
  name: string;
  logo: React.ReactNode;
  status: string;
  description: string;
  configurationSchema?: IntegrationConfigField[];
};

export type IntegrationConfigField = {
  key: string;
  label: string;
  type: "string" | "number" | "boolean" | "select";
  required?: boolean;
  helpText?: string;
  options?: string[];
};

// Example API type
export type WorkspaceApi = {
  id: string;
  name: string;
  logo: React.ReactNode;
  status: string;
  description: string;
  configurationSchema?: IntegrationConfigField[];
};

// Example data for integrations
export const WORKSPACE_INTEGRATIONS: Integration[] = [
  {
    id: "integration-1",
    name: "Salesforce",
    logo: <Users className="w-8 h-8 text-blue-500" />,
    status: "Active",
    description: "Sync contacts and leads with Salesforce.",
    configurationSchema: [
      { key: "apiKey", label: "API Key", type: "string", required: true, helpText: "Your Salesforce API key." },
      { key: "sandbox", label: "Use Sandbox", type: "boolean", helpText: "Enable to use Salesforce sandbox environment." },
    ],
  },
  {
    id: "integration-2",
    name: "Zendesk",
    logo: <Users className="w-8 h-8 text-green-500" />,
    status: "Inactive",
    description: "Connect support tickets with Zendesk.",
    configurationSchema: [
      { key: "subdomain", label: "Subdomain", type: "string", required: true, helpText: "Your Zendesk subdomain." },
      { key: "token", label: "API Token", type: "string", required: true, helpText: "Your Zendesk API token." },
    ],
  },
];

// Example data for APIs
export const WORKSPACE_APIS: WorkspaceApi[] = [
  {
    id: "api-1",
    name: "Custom Webhook API",
    logo: <Users className="w-8 h-8 text-purple-500" />,
    status: "Active",
    description: "Send and receive data via webhooks.",
    configurationSchema: [
      { key: "endpoint", label: "Endpoint URL", type: "string", required: true, helpText: "The URL to send webhooks to." },
      { key: "secret", label: "Secret", type: "string", helpText: "Optional secret for signing requests." },
    ],
  },
  {
    id: "api-2",
    name: "Reporting API",
    logo: <Users className="w-8 h-8 text-orange-500" />,
    status: "Inactive",
    description: "Access reporting data programmatically.",
    configurationSchema: [
      { key: "accessToken", label: "Access Token", type: "string", required: true, helpText: "API access token." },
    ],
  },
];

// ... rest of the file remains unchanged ...