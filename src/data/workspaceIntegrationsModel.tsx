import React from 'react';
import { Users, MessageSquare, Bot, Settings, User, Slack, Code2, Brain } from 'lucide-react';

// SVGs for logos
const AsanaLogo = (
  <svg viewBox="0 0 32 32" width={32} height={32} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="24.5" r="5.5" fill="#FC636B"/>
    <circle cx="6.5" cy="13.5" r="5.5" fill="#FCA85D"/>
    <circle cx="25.5" cy="13.5" r="5.5" fill="#FFD24A"/>
  </svg>
);

const JiraLogo = (
  <svg viewBox="0 0 32 32" width={32} height={32} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="32" height="32" rx="8" fill="#2684FF"/>
    <path d="M16 6.5L25.5 16L16 25.5L6.5 16L16 6.5Z" fill="white"/>
    <path d="M16 11.5L20.5 16L16 20.5L11.5 16L16 11.5Z" fill="#2684FF"/>
  </svg>
);

const ConfluenceLogo = (
  <svg viewBox="0 0 32 32" width={32} height={32} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="32" height="32" rx="8" fill="#172B4D"/>
    <path d="M10 22C10 22 13.5 18.5 16 16C18.5 13.5 22 10 22 10" stroke="#2684FF" strokeWidth="2" strokeLinecap="round"/>
    <path d="M10 10C10 10 13.5 13.5 16 16C18.5 18.5 22 22 22 22" stroke="#2684FF" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const GoToMeetingLogo = (
  <svg viewBox="0 0 32 32" width={32} height={32} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#F68D2E"/>
    <path d="M16 8v16M8 16h16" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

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
    logo: GoToMeetingLogo,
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
    logo: AsanaLogo,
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
    logo: JiraLogo,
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
    logo: ConfluenceLogo,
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
    name: "Users",
    logo: <User className="w-8 h-8 text-[#2563eb]" />,
    status: "Active",
    description: "Programmatic access to user data and management.",
    configurationSchema: [
      { key: "accessToken", label: "Access Token", type: "string", required: true, helpText: "API access token." },
    ],
  },
  {
    id: "api-configs",
    name: "API Configs",
    logo: <Settings className="w-8 h-8 text-orange-500" />,
    status: "Active",
    description: "Manage and retrieve API configuration settings.",
    configurationSchema: [
      { key: "accessToken", label: "Access Token", type: "string", required: true, helpText: "API access token." },
    ],
  },
  {
    id: "api-authentication",
    name: "Authentication",
    logo: <Code2 className="w-8 h-8 text-purple-500" />,
    status: "Active",
    description: "Authentication and authorization for your workspace APIs.",
    configurationSchema: [
      { key: "clientId", label: "Client ID", type: "string", required: true, helpText: "OAuth client ID." },
      { key: "clientSecret", label: "Client Secret", type: "string", required: true, helpText: "OAuth client secret." },
    ],
  },
];