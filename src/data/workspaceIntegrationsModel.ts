import { faker } from '@faker-js/faker';
import { Users } from 'lucide-react';
import React from 'react';

export type IntegrationStatus = 'Active' | 'Inactive' | 'Not Configured';

export type Integration = {
  id: string;
  name: string;
  description: string;
  logo: React.ReactNode;
  status: IntegrationStatus;
};

export type WorkspaceApi = {
  id: string;
  name: string;
  description: string;
  logo: React.ReactNode;
  status: 'Active' | 'Inactive';
};

const USERS_API_INTEGRATION: Integration = {
  id: 'users-api',
  name: 'Users API',
  description: 'Programmatically manage users, roles, and groups within your workspace.',
  logo: <Users className="w-6 h-6 text-blue-600" />,
  status: 'Active',
};

const SLACK_INTEGRATION: Integration = {
  id: 'slack',
  name: 'Slack',
  description: 'Receive notifications and manage tasks directly from your Slack channels.',
  logo: <img src="https://a.slack-edge.com/80588/marketing/img/meta/slack_hash_256.png" alt="Slack Logo" className="w-8 h-8" />,
  status: 'Not Configured',
};

const SALESFORCE_INTEGRATION: Integration = {
  id: 'salesforce',
  name: 'Salesforce',
  description: 'Sync contacts, leads, and activities between your workspace and Salesforce.',
  logo: <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Salesforce.com_logo.svg/2560px-Salesforce.com_logo.svg.png" alt="Salesforce Logo" className="w-8 h-8" />,
  status: 'Inactive',
};

export const WORKSPACE_INTEGRATIONS: Integration[] = [
  USERS_API_INTEGRATION,
  SLACK_INTEGRATION,
  SALESFORCE_INTEGRATION,
];

export const WORKSPACE_APIS: WorkspaceApi[] = [
  {
    id: 'auth-api',
    name: 'Authentication API',
    description: 'Manage API keys and authentication for your custom integrations.',
    logo: <Users className="w-6 h-6 text-green-600" />,
    status: 'Active',
  },
  {
    id: 'billing-api',
    name: 'Billing API',
    description: 'Access invoices and manage subscription details programmatically.',
    logo: <Users className="w-6 h-6 text-yellow-600" />,
    status: 'Inactive',
  },
];