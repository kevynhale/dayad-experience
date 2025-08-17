import { faker } from '@faker-js/faker';
import { WORKSPACE_USERS, WorkspaceUser } from './workspaceUsersModel';

export type InitiativeStatus = 'Backlog' | 'To Do' | 'In Progress' | 'In Review' | 'Done';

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
};

const COMPONENTS = ['Frontend', 'Backend', 'API', 'Mobile App', 'Database', 'Infrastructure'];
const PRODUCTS = ['GoTo Connect', 'GoTo Webinar', 'GoTo App', 'Admin Center', 'Inbox'];
const STATUSES: InitiativeStatus[] = ['Backlog', 'To Do', 'In Progress', 'In Review', 'Done'];

export const generateInitiatives = (count: number): Initiative[] => {
  const initiatives: Initiative[] = [];
  for (let i = 0; i < count; i++) {
    const status = faker.helpers.arrayElement(STATUSES);
    initiatives.push({
      id: faker.string.uuid(),
      name: faker.hacker.phrase().replace(/^./, (letter) => letter.toUpperCase()),
      tier: faker.helpers.arrayElement([1, 2, 3, 4, 5]),
      targetDate: faker.date.future(),
      jiraId: `PROJ-${faker.number.int({ min: 100, max: 2000 })}`,
      jiraLink: `https://jira.example.com/browse/PROJ-${faker.number.int({ min: 100, max: 2000 })}`,
      assignee: faker.helpers.arrayElement(WORKSPACE_USERS),
      components: faker.helpers.arrayElements(COMPONENTS, { min: 1, max: 3 }),
      affectedProducts: faker.helpers.arrayElements(PRODUCTS, { min: 1, max: 2 }),
      status: status,
      orderNumber: i + 1,
    });
  }
  return initiatives;
};

export const WORKSPACE_INITIATIVES = generateInitiatives(25);