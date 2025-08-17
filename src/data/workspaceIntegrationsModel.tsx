import React from 'react';
import { Users, MessageSquare, Video, Bot, Settings, User, Slack, Book, Code2, Brain } from 'lucide-react';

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

export type WorkspaceApi = {
  id: string;
  name: string;
  logo: React.ReactNode;
  status: string;
  description: string;
  configurationSchema?: IntegrationConfigField[];
};

// --- Static Integrations List ---
export const WORKSPACE_INTEGRATIONS: Integration[] = [
  {
    id: "integration-slack",
    name: "Slack",
    logo: <Slack className="w-8 h-8 text-[#611f69]" />,
    status: "Active",
    description: "Connect Slack channels for team notifications and messaging.",
    configurationSchema: [
      { key: "webhookUrl", label: "Webhook URL", type: "string", required: true, helpText: "Your Slack webhook URL." },
      { key: "channel", label: "Channel", type: "string", required: false, helpText: "Default Slack channel to post to." },
    ],
  },
  {
    id: "integration-goto-meeting",
    name: "GoTo Meeting",
    logo: <Video className="w-8 h-8 text-[#f68d2e]" />,
    status: "Active",
    description: "Schedule and join GoTo Meetings directly from your workspace.",
    configurationSchema: [
      { key: "apiKey", label: "API Key", type: "string", required: true, helpText: "Your GoTo Meeting API key." },
      { key: "organizerKey", label: "Organizer Key", type: "string", required: true, helpText: "Your GoTo Meeting organizer key." },
    ],
  },
  {
    id: "integration-asana",
    name: "Asana",
    logo: <Book className="w-8 h-8 text-[#273347]" />,
    status: "Inactive",
    description: "Sync tasks and projects with Asana.",
    configurationSchema: [
      { key: "personalAccessToken", label: "Personal Access Token", type: "string", required: true, helpText: "Your Asana personal access token." },
      { key: "workspaceId", label: "Workspace ID", type: "string", required: false, helpText: "Asana workspace ID (optional)." },
    ],
  },
  {
    id: "integration-jira",
    name: "Jira",
    logo: <Code2 className="w-8 h-8 text-[#0052cc]" />,
    status: "Active",
    description: "Integrate with Jira for issue tracking and project management.",
    configurationSchema: [
      { key: "baseUrl", label: "Jira Base URL", type: "string", required: true, helpText: "Your Jira instance URL." },
      { key: "email", label: "Email", type: "string", required: true, helpText: "Jira account email." },
      { key: "apiToken", label: "API Token", type: "string", required: true, helpText: "Jira API token." },
    ],
  },
  {
    id: "integration-confluence",
    name: "Confluence",
    logo: <Book className="w-8 h-8 text-[#172b4d]" />,
    status: "Inactive",
    description: "Connect to Confluence for documentation and knowledge sharing.",
    configurationSchema: [
      { key: "baseUrl", label: "Confluence Base URL", type: "string", required: true, helpText: "Your Confluence instance URL." },
      { key: "email", label: "Email", type: "string", required: true, helpText: "Confluence account email." },
      { key: "apiToken", label: "API Token", type: "string", required: true, helpText: "Confluence API token." },
    ],
  },
  {
    id: "integration-custom-ai",
    name: "Custom AI Provider",
    logo: <Brain className="w-8 h-8 text-[#7c3aed]" />,
    status: "Active",
    description: "Connect your own AI provider for chat and analysis features.",
    configurationSchema: [
      { key: "apiKey", label: "API Key", type: "string", required: true, helpText: "Your AI provider API key." },
      { key: "apiUrl", label: "API Endpoint URL", type: "string", required: true, helpText: "Your AI provider endpoint URL." },
      { key: "modelName", label: "Model Name", type: "string", required: true, helpText: "The model to use (e.g., gpt-4-turbo)." },
    ],
  },
  {
    id: "integration-salesforce",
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
    id: "integration-zendesk",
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

// --- Static APIs List ---
export const WORKSPACE_APIS: WorkspaceApi[] = [
  {
    id: "api-users",
    name: "Users API",
    logo: <User className="w-8 h-8 text-[#2563eb]" />,
    status: "Active",
    description: "Programmatic access to user data and management.",
    configurationSchema: [
      { key: "accessToken", label: "Access Token", type: "string", required: true, helpText: "API access token." },
    ],
  },
  {
    id: "api-custom-webhook",
    name: "Custom Webhook API",
    logo: <MessageSquare className="w-8 h-8 text-purple-500" />,
    status: "Active",
    description: "Send and receive data via webhooks.",
    configurationSchema: [
      { key: "endpoint", label: "Endpoint URL", type: "string", required: true, helpText: "The URL to send webhooks to." },
      { key: "secret", label: "Secret", type: "string", helpText: "Optional secret for signing requests." },
    ],
  },
  {
    id: "api-reporting",
    name: "Reporting API",
    logo: <Settings className="w-8 h-8 text-orange-500" />,
    status: "Inactive",
    description: "Access reporting data programmatically.",
    configurationSchema: [
      { key: "accessToken", label: "Access Token", type: "string", required: true, helpText: "API access token." },
    ],
  },
];