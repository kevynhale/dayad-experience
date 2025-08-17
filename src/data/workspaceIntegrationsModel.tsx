import { faker } from '@faker-js/faker';
import { Users } from 'lucide-react';
import React from 'react';

export type IntegrationStatus = 'Active' | 'Inactive' | 'Not Configured';

export type IntegrationConfigField = {
  key: string;
  label: string;
  type: 'string' | 'number' | 'boolean' | 'select';
  required?: boolean;
  options?: string[]; // for select type
  helpText?: string;
};

export type Integration = {
  id: string;
  name: string;
  description: string;
  logo: React.ReactNode;
  status: IntegrationStatus;
  category: string;
  configurationSchema?: IntegrationConfigField[];
};

export type WorkspaceApi = {
  id: string;
  name: string;
  description: string;
  logo: React.ReactNode;
  status: 'Active' | 'Inactive';
  configurationSchema?: IntegrationConfigField[];
};

const SLACK_INTEGRATION: Integration = {
  id: 'slack',
  name: 'Slack',
  description: 'Receive notifications and manage tasks directly from your Slack channels.',
  logo: <img src="https://a.slack-edge.com/80588/marketing/img/meta/slack_hash_256.png" alt="Slack Logo" className="w-8 h-8" />,
  status: 'Not Configured',
  category: 'Collaboration',
  configurationSchema: [
    { key: "webhookUrl", label: "Webhook URL", type: "string", required: true, helpText: "Your Slack incoming webhook URL." },
    { key: "channel", label: "Channel", type: "string", required: false, helpText: "Default channel to post messages to." },
    { key: "botName", label: "Bot Name", type: "string", required: false, helpText: "Name to display for the bot." },
  ],
};

const SALESFORCE_INTEGRATION: Integration = {
  id: 'salesforce',
  name: 'Salesforce',
  description: 'Sync contacts, leads, and activities between your workspace and Salesforce.',
  logo: <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Salesforce.com_logo.svg/2560px-Salesforce.com_logo.svg.png" alt="Salesforce Logo" className="w-8 h-8" />,
  status: 'Inactive',
  category: 'CRM',
  configurationSchema: [
    { key: "clientId", label: "Client ID", type: "string", required: true, helpText: "Your Salesforce OAuth client ID." },
    { key: "clientSecret", label: "Client Secret", type: "string", required: true, helpText: "Your Salesforce OAuth client secret." },
    { key: "instanceUrl", label: "Instance URL", type: "string", required: true, helpText: "Your Salesforce instance URL." },
  ],
};

const JIRA_INTEGRATION: Integration = {
  id: 'jira',
  name: 'Jira',
  description: 'Track issues and manage agile projects with Jira integration.',
  logo: <img src="https://cdn.worldvectorlogo.com/logos/jira-1.svg" alt="Jira Logo" className="w-8 h-8" />,
  status: 'Not Configured',
  category: 'Project Management',
  configurationSchema: [
    { key: "baseUrl", label: "Jira Base URL", type: "string", required: true, helpText: "Your Jira cloud instance URL." },
    { key: "apiToken", label: "API Token", type: "string", required: true, helpText: "Jira API token for authentication." },
    { key: "email", label: "User Email", type: "string", required: true, helpText: "Email address associated with your Jira account." },
  ],
};

const ASANA_INTEGRATION: Integration = {
  id: 'asana',
  name: 'Asana',
  description: 'Manage tasks and projects seamlessly with Asana integration.',
  logo: <img src="https://cdn.worldvectorlogo.com/logos/asana-1.svg" alt="Asana Logo" className="w-8 h-8" />,
  status: 'Not Configured',
  category: 'Project Management',
  configurationSchema: [
    { key: "personalAccessToken", label: "Personal Access Token", type: "string", required: true, helpText: "Your Asana personal access token." },
    { key: "workspaceId", label: "Workspace ID", type: "string", required: false, helpText: "ID of the Asana workspace to use." },
  ],
};

const GITHUB_INTEGRATION: Integration = {
  id: 'github',
  name: 'GitHub',
  description: 'Connect your repositories and automate workflows with GitHub integration.',
  logo: <img src="https://cdn.worldvectorlogo.com/logos/github-icon-1.svg" alt="GitHub Logo" className="w-8 h-8" />,
  status: 'Inactive',
  category: 'Development',
  configurationSchema: [
    { key: "accessToken", label: "Access Token", type: "string", required: true, helpText: "GitHub personal access token." },
    { key: "organization", label: "Organization", type: "string", required: false, helpText: "GitHub organization name (optional)." },
  ],
};

const CONFLUENCE_INTEGRATION: Integration = {
  id: 'confluence',
  name: 'Confluence',
  description: 'Collaborate on documentation and knowledge bases with Confluence integration.',
  logo: <img src="https://cdn.worldvectorlogo.com/logos/confluence-1.svg" alt="Confluence Logo" className="w-8 h-8" />,
  status: 'Not Configured',
  category: 'Documentation',
  configurationSchema: [
    { key: "baseUrl", label: "Confluence Base URL", type: "string", required: true, helpText: "Your Confluence cloud instance URL." },
    { key: "apiToken", label: "API Token", type: "string", required: true, helpText: "Confluence API token for authentication." },
    { key: "email", label: "User Email", type: "string", required: true, helpText: "Email address associated with your Confluence account." },
  ],
};

const GOTOMEETING_INTEGRATION: Integration = {
  id: 'gotomeeting',
  name: 'GoToMeeting',
  description: 'Schedule and join meetings directly from your workspace with GoToMeeting integration.',
  logo: <img src="https://upload.wikimedia.org/wikipedia/commons/2/2d/GoToMeeting_Logo.png" alt="GoToMeeting Logo" className="w-8 h-8" />,
  status: 'Active',
  category: 'Meetings',
  configurationSchema: [
    { key: "clientId", label: "Client ID", type: "string", required: true, helpText: "GoToMeeting API client ID." },
    { key: "clientSecret", label: "Client Secret", type: "string", required: true, helpText: "GoToMeeting API client secret." },
    { key: "redirectUri", label: "Redirect URI", type: "string", required: true, helpText: "OAuth redirect URI." },
  ],
};

const CUSTOM_AI_PROVIDER_INTEGRATION: Integration = {
  id: 'custom-ai-provider',
  name: 'Custom AI Provider',
  description: 'Integrate your own AI provider for advanced automation and analysis.',
  logo: (
    <img
      src="https://cdn-icons-png.flaticon.com/512/4712/4712100.png"
      alt="Custom AI Provider Logo"
      className="w-8 h-8"
      style={{ background: "#fff", borderRadius: "50%" }}
    />
  ),
  status: 'Not Configured',
  category: 'AI',
  configurationSchema: [
    {
      key: "apiKey",
      label: "API Key",
      type: "string",
      required: true,
      helpText: "Your provider's secret API key.",
    },
    {
      key: "endpoint",
      label: "Endpoint URL",
      type: "string",
      required: true,
      helpText: "The base URL for your AI provider's API.",
    },
    {
      key: "model",
      label: "Model Name",
      type: "string",
      required: false,
      helpText: "The model to use (e.g., gpt-4-turbo).",
    },
    {
      key: "useStreaming",
      label: "Enable Streaming",
      type: "boolean",
      required: false,
      helpText: "Enable streaming responses if supported.",
    },
    {
      key: "region",
      label: "Region",
      type: "select",
      required: false,
      options: ["us-east-1", "eu-west-1", "ap-southeast-1"],
      helpText: "Select the region for your provider.",
    },
  ],
};

export const WORKSPACE_INTEGRATIONS: Integration[] = [
  SLACK_INTEGRATION,
  SALESFORCE_INTEGRATION,
  JIRA_INTEGRATION,
  ASANA_INTEGRATION,
  GITHUB_INTEGRATION,
  CONFLUENCE_INTEGRATION,
  GOTOMEETING_INTEGRATION,
  CUSTOM_AI_PROVIDER_INTEGRATION,
];

export const WORKSPACE_APIS: WorkspaceApi[] = [
  {
    id: 'users-api',
    name: 'Users API',
    description: 'Programmatically manage users, roles, and groups within your workspace.',
    logo: <Users className="w-6 h-6 text-blue-600" />,
    status: 'Active',
    configurationSchema: [
      { key: "apiKey", label: "API Key", type: "string", required: true, helpText: "API key for authenticating requests." },
      { key: "baseUrl", label: "Base URL", type: "string", required: true, helpText: "Base URL for the Users API." },
    ],
  },
  {
    id: 'auth-api',
    name: 'Authentication API',
    description: 'Manage API keys and authentication for your custom integrations.',
    logo: <Users className="w-6 h-6 text-green-600" />,
    status: 'Active',
    configurationSchema: [
      { key: "clientId", label: "Client ID", type: "string", required: true, helpText: "OAuth client ID." },
      { key: "clientSecret", label: "Client Secret", type: "string", required: true, helpText: "OAuth client secret." },
    ],
  },
  {
    id: 'billing-api',
    name: 'Billing API',
    description: 'Access invoices and manage subscription details programmatically.',
    logo: <Users className="w-6 h-6 text-yellow-600" />,
    status: 'Inactive',
    configurationSchema: [
      { key: "apiKey", label: "API Key", type: "string", required: true, helpText: "API key for billing API." },
    ],
  },
];