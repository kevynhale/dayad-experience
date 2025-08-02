import { faker } from "@faker-js/faker";

export type DemoData = {
  users: any[];
  userGroups: any[];
  inboxes: any[];
  phoneNumbers: any[];
  extensions: any[];
  roles: any[];
  dialPlans: any[];
  // Add more as needed
};

export function generateDemoData(accountName: string): DemoData {
  // Use accountName as a seed for deterministic data per account
  faker.seed(accountName.split("").reduce((a, c) => a + c.charCodeAt(0), 0));

  // Users
  const users = Array.from({ length: faker.number.int({ min: 30, max: 60 }) }).map((_, i) => ({
    id: i + 1,
    name: faker.person.fullName(),
    email: faker.internet.email(),
    status: faker.helpers.arrayElement(["Active", "Inactive", "Invite sent", "No products"]),
    role: faker.helpers.arrayElement(["Super admin", "Admin", "Member", "Support", "QA"]),
    userGroups: [],
    products: [],
    capabilities: [],
    extension: faker.number.int({ min: 1000, max: 9999 }).toString(),
    avatar: faker.image.avatar(),
  }));

  // User groups
  const groupNames = ["Administrators", "Support", "Sales", "QA", "Managers", "Developers"];
  const userGroups = groupNames.map((name, i) => ({
    id: i + 1,
    name,
    color: faker.color.rgb(),
    members: faker.helpers.shuffle(users.map(u => u.id)).slice(0, faker.number.int({ min: 6, max: 16 })),
    managers: [],
  }));

  // Inboxes
  const inboxes = Array.from({ length: faker.number.int({ min: 5, max: 10 }) }).map((_, i) => ({
    id: i + 1,
    name: faker.company.name(),
    channels: [],
    team: faker.helpers.shuffle(users).slice(0, faker.number.int({ min: 2, max: 8 })),
  }));

  // Phone numbers
  const phoneNumbers = Array.from({ length: faker.number.int({ min: 10, max: 20 }) }).map((_, i) => ({
    id: i + 1,
    number: `+1 ${faker.number.int({ min: 200, max: 999 })} ${faker.number.int({ min: 200, max: 999 })} ${faker.number.int({ min: 1000, max: 9999 })}`,
    name: faker.company.name(),
    callerId: faker.company.name(),
    type: "2-way",
    routeTo: null,
  }));

  // Extensions
  const extensions = Array.from({ length: faker.number.int({ min: 20, max: 40 }) }).map((_, i) => ({
    extension: faker.number.int({ min: 1000, max: 9999 }).toString(),
    name: faker.company.name(),
    type: faker.helpers.arrayElement(["Direct extension", "Dial plan", "Ring group"]),
    omitFromDirectory: faker.datatype.boolean(),
  }));

  // Dial plans (subset of extensions)
  const dialPlans = extensions
    .filter((ext) => ext.type === "Dial plan")
    .map((ext) => ({
      ...ext,
      assignedPhoneNumbers: [],
      callVolume: faker.number.int({ min: 0, max: 100 }),
    }));

  // Roles
  const roles = [
    { name: "Super admin", system: true, description: "All permissions" },
    { name: "Admin", system: true, description: "Most permissions" },
    { name: "Member", system: true, description: "End user" },
    { name: "Support", system: false, description: "Support staff" },
    { name: "QA", system: false, description: "Quality assurance" },
  ];

  // Assign userGroups to users
  users.forEach(user => {
    user.userGroups = faker.helpers.shuffle(userGroups.map(g => g.name)).slice(0, faker.number.int({ min: 0, max: 2 }));
  });

  // Assign managers to groups
  userGroups.forEach(group => {
    group.managers = faker.helpers.shuffle(group.members).slice(0, faker.number.int({ min: 1, max: 3 }));
  });

  return {
    users,
    userGroups,
    inboxes,
    phoneNumbers,
    extensions,
    roles,
    dialPlans,
  };
}