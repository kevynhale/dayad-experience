import { faker } from '@faker-js/faker';
import { WORKSPACE_USERS, WorkspaceUser } from './workspaceUsersModel';

export type InitiativeStatus = 'PROBLEM DISCOVERY' | 'PROBLEM DEFINITION' | 'FOR APPROVAL' | 'SOLUTION DESIGN' | 'BLOCKED' | 'IN PROGRESS' | 'ROLLOUT' | 'DONE';
export type InitiativePriority = 'Low' | 'Medium' | 'High' | 'Highest';

export type Initiative = {
  id: string;
  name: string;
  tier: 1 | 2 | 3 | 4 | 5;
  targetDate: Date;
  jiraId: string;
  jiraLink: string;
  assignee: WorkspaceUser;
  components: string[];
  affectedProducts: string[];
  status: InitiativeStatus;
  orderNumber: number;
  epic?: { id: string; title: string };
  priority: InitiativePriority;
  storyPoints: number;
};

const COMPONENTS = ['Frontend', 'Backend', 'API', 'Mobile App', 'Database', 'Infrastructure'];
const PRODUCTS = ['GoTo Connect', 'GoTo Webinar', 'GoTo App', 'Admin Center', 'Inbox'];
const STATUSES: InitiativeStatus[] = ['PROBLEM DISCOVERY', 'PROBLEM DEFINITION', 'FOR APPROVAL', 'SOLUTION DESIGN', 'BLOCKED', 'IN PROGRESS', 'ROLLOUT', 'DONE'];
const PRIORITIES: InitiativePriority[] = ['Low', 'Medium', 'High', 'Highest'];

export const generateInitiatives = (count: number): Initiative[] => {
  const initiatives: Initiative[] = [];
  for (let i = 0; i < count; i++) {
    const status = faker.helpers.arrayElement(STATUSES);
    initiatives.push({
      id: faker.string.uuid(),
      name: faker.hacker.phrase().replace(/^./, (letter) => letter.toUpperCase()),
      tier: faker.helpers.arrayElement([1, 2, 3, 4, 5]),
      targetDate: faker.date.future(),
      jiraId: `GTC-${faker.number.int({ min: 100, max: 999 })}`,
      jiraLink: `https://jira.example.com/browse/GTC-${faker.number.int({ min: 100, max: 2000 })}`,
      assignee: faker.helpers.arrayElement(WORKSPACE_USERS),
      components: faker.helpers.arrayElements(COMPONENTS, { min: 1, max: 3 }),
      affectedProducts: faker.helpers.arrayElements(PRODUCTS, { min: 1, max: 2 }),
      status: status,
      orderNumber: i + 1,
      epic: faker.datatype.boolean(0.3) ? { id: `GTC-${faker.number.int({ min: 100, max: 999 })}`, title: faker.lorem.words(3) } : undefined,
      priority: faker.helpers.arrayElement(PRIORITIES),
      storyPoints: faker.number.int({ min: 1, max: 13 }),
    });
  }
  return initiatives;
};

export const WORKSPACE_INITIATIVES = generateInitiatives(46);