import { faker } from '@faker-js/faker';

export type WorkspaceUserRole = 'Product' | 'UX & Research' | 'Training' | 'Support' | 'Sales' | 'Admin';
export type WorkspaceUserStatus = 'active' | 'deactivated';

export type WorkspaceUser = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: WorkspaceUserRole;
  status: WorkspaceUserStatus;
  avatar: string; // Empty string if not set
};

const ROLES: WorkspaceUserRole[] = ['Product', 'UX & Research', 'Training', 'Support', 'Sales', 'Admin'];
const STATUSES: WorkspaceUserStatus[] = ['active', 'deactivated'];

export const generateWorkspaceUsers = (count: number): WorkspaceUser[] => {
  const users: WorkspaceUser[] = [];
  for (let i = 0; i < count; i++) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    users.push({
      id: faker.string.uuid(),
      firstName,
      lastName,
      email: faker.internet.email({ firstName, lastName }),
      role: faker.helpers.arrayElement(ROLES),
      status: faker.helpers.arrayElement(STATUSES),
      avatar: "", // No mock avatar, always empty string by default
    });
  }
  return users;
};

// Let's start with a list of 30 users.
export let WORKSPACE_USERS = generateWorkspaceUsers(30);