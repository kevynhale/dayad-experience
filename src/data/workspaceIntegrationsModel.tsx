import React from 'react';
import { Users, Slack, Code2, Brain, GitBranch } from 'lucide-react';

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

const GitHubLogo = (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
    <rect width="32" height="32" rx="8" fill="#181717"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M16 6C10.477 6 6 10.477 6 16C6 20.418 9.065 24.063 13.205 25.18C13.805 25.29 14.025 24.927 14.025 24.612C14.025 24.327 14.015 23.527 14.01 22.527C10.726 23.227 10.095 20.977 10.095 20.977C9.545 19.627 8.755 19.277 8.755 19.277C7.635 18.527 8.845 18.542 8.845 18.542C10.085 18.632 10.735 19.822 10.735 19.822C11.845 21.722 13.655 21.202 14.325 20.892C14.435 20.112 14.745 19.582 15.085 19.282C12.345 18.982 9.485 17.882 9.485 13.642C9.485 12.442 9.925 11.482 10.635 10.752C10.525 10.452 10.145 9.252 10.745 7.652C10.745 7.652 11.665 7.332 13.995 8.882C14.865 8.642 15.785 8.522 16.705 8.522C17.625 8.522 18.545 8.642 19.415 8.882C21.745 7.332 22.665 7.652 22.665 7.652C23.265 9.252 22.885 10.452 22.775 10.752C23.485 11.482 23.925 12.442 23.925 13.642C23.925 17.892 21.065 18.982 18.325 19.282C18.765 19.662 19.155 20.422 19.155 21.582C19.155 23.222 19.145 24.272 19.145 24.612C19.145 24.927 19.365 25.295 19.975 25.18C24.135 24.063 27.2 20.418 27.2 16C27.2 10.477 22.523 6 16 6Z" fill="#fff"/>
  </svg>
);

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

// --- Static Integrations List ---
export const WORKSPACE_INTEGRATIONS: Integration[] = [
  {
    id: "integration-slack",
    name: "Slack",
    logo: <Slack className="w-8 h-8 text-[#611f69]" />,
    status: "Active",
    description: "Connect Slack channels for team notifications and messaging.",
    configKey: "slack",
  },
  {
    id: "integration-goto-meeting",
    name: "GoTo Meeting",
    logo: GoToMeetingLogo,
    status: "Active",
    description: "Schedule and join GoTo Meetings directly from your workspace.",
    configKey: "goto_meeting",
  },
  {
    id: "integration-asana",
    name: "Asana",
    logo: AsanaLogo,
    status: "Inactive",
    description: "Sync tasks and projects with Asana.",
    configKey: "asana",
  },
  {
    id: "integration-jira",
    name: "Jira",
    logo: JiraLogo,
    status: "Active",
    description: "Integrate with Jira for issue tracking and project management.",
    configKey: "jira",
  },
  {
    id: "integration-confluence",
    name: "Confluence",
    logo: ConfluenceLogo,
    status: "Inactive",
    description: "Connect to Confluence for documentation and knowledge sharing.",
    configKey: "confluence",
  },
  {
    id: "integration-github",
    name: "GitHub",
    logo: GitHubLogo,
    status: "Active",
    description: "Sync issues and pull requests with GitHub.",
    configKey: "github",
  },
  {
    id: "integration-salesforce",
    name: "Salesforce",
    logo: <Users className="w-8 h-8 text-blue-500" />,
    status: "Active",
    description: "Sync contacts and leads with Salesforce.",
    configKey: "salesforce",
  },
];

// --- Integration Config Fields ---
export const INTEGRATION_CONFIGS: IntegrationConfig = {
  asana: {
    fields: [
      {
        name: "access_token",
        label: "Personal Access Token",
        type: "password",
        required: true,
        help: "Create a Personal Access Token in Asana via Profile Settings > Apps > Manage Developer Apps."
      }
    ]
  },
  slack: {
    fields: [
      {
        name: "bot_token",
        label: "Bot/User Token",
        type: "password",
        required: true,
        help: "Create a Slack App, enable OAuth & Permissions, and retrieve your Bot/User Token (starts with 'xoxb-' or 'xoxp-')."
      }
    ]
  },
  jira: {
    fields: [
      {
        name: "base_url",
        label: "Jira Instance URL",
        type: "text",
        required: true,
        help: "e.g. https://your-domain.atlassian.net"
      },
      {
        name: "email",
        label: "User Email (for basic auth)",
        type: "text",
        required: true,
        help: "Email address associated with your Jira account."
      },
      {
        name: "api_token",
        label: "API Token",
        type: "password",
        required: true,
        help: "Get API Token from Atlassian at https://id.atlassian.com/manage-profile/security/api-tokens."
      }
    ]
  },
  confluence: {
    fields: [
      {
        name: "base_url",
        label: "Confluence Instance URL",
        type: "text",
        required: true,
        help: "e.g. https://your-domain.atlassian.net/wiki"
      },
      {
        name: "email",
        label: "User Email (for basic auth)",
        type: "text",
        required: true,
        help: "Email address associated with your Confluence account."
      },
      {
        name: "api_token",
        label: "API Token",
        type: "password",
        required: true,
        help: "Get API Token from Atlassian at https://id.atlassian.com/manage-profile/security/api-tokens."
      }
    ]
  },
  github: {
    fields: [
      {
        name: "access_token",
        label: "Personal Access Token",
        type: "password",
        required: true,
        help: "Generate a Personal Access Token at https://github.com/settings/tokens"
      }
    ]
  },
  salesforce: {
    fields: [
      {
        name: "instance_url",
        label: "Salesforce Instance URL",
        type: "text",
        required: true,
        help: "e.g. https://your-domain.my.salesforce.com"
      },
      {
        name: "client_id",
        label: "Client ID",
        type: "text",
        required: true,
        help: "Salesforce connected app Client ID"
      },
      {
        name: "client_secret",
        label: "Client Secret",
        type: "password",
        required: true,
        help: "Salesforce connected app Client Secret"
      },
      {
        name: "username",
        label: "Salesforce Username",
        type: "text",
        required: true,
        help: "Salesforce user account username"
      },
      {
        name: "password",
        label: "Salesforce Password (+Security Token)",
        type: "password",
        required: true,
        help: "Password plus the user's security token (concatenate together)"
      }
    ]
  }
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