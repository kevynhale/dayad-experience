import { Faker, en, es, pt_BR, fr, de } from "@faker-js/faker";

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

const CURRENT_USER_ID = 1;

const localeMap = {
  en,
  es,
  pt_BR,
  fr,
  de,
};

function randomNANPNumber(faker: Faker) {
  const areaCodes = [
    212, 213, 305, 312, 323, 347, 408, 415, 416, 425, 480, 512, 602, 617, 650, 702, 703, 704, 718, 786, 801, 818, 832, 858, 905, 917, 929, 972, 980
  ];
  const area = areaCodes[Math.floor(Math.random() * areaCodes.length)];
  const central = Math.floor(200 + Math.random() * 800);
  const line = Math.floor(1000 + Math.random() * 9000);
  return `+1 ${area} ${central} ${line}`;
}

// Helper to get initials
function getInitials(name: string) {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
}

export function generateDemoData(accountName: string, fakerLocale: string = 'en'): DemoData {
  // Create a new Faker instance with the specified locale
  const faker = new Faker({
    locale: [localeMap[fakerLocale as keyof typeof localeMap] || en],
  });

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

  // Extensions
  const extensions = Array.from({ length: faker.number.int({ min: 20, max: 40 }) }).map((_, i) => ({
    extension: faker.number.int({ min: 1000, max: 9999 }).toString(),
    name: faker.company.name(),
    type: faker.helpers.arrayElement(["Direct extension", "Dial plan", "Ring group"]),
    omitFromDirectory: faker.datatype.boolean(),
  }));

  // Ensure current user has a direct extension
  const currentUserExtension = users.find(u => u.id === CURRENT_USER_ID)?.extension;
  if (currentUserExtension) {
      const hasExtension = extensions.some(ext => ext.extension === currentUserExtension && ext.type === "Direct extension");
      if (!hasExtension) {
          extensions.push({
              extension: currentUserExtension,
              name: users.find(u => u.id === CURRENT_USER_ID)?.name || 'Current User',
              type: "Direct extension",
              omitFromDirectory: false,
          });
      }
  }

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

  // --- Phone numbers: generate and assign to dial plans/extensions ---
  const allExtensions: { type: string; extension: string; name: string }[] = [
    ...dialPlans.map((p) => ({
      type: "Dial plan",
      extension: p.extension,
      name: p.name,
    })),
    ...extensions.map((e) => ({
      type: e.type || "Extension",
      extension: e.extension,
      name: e.name,
    })),
  ];

  const count = Math.floor(10 + Math.random() * 11);
  const phoneNumbers = Array.from({ length: count }).map((_, i) => {
    const number = randomNANPNumber(faker);
    const name = number;
    const unconfigured = Math.random() < 0.2;
    let routeTo: { type: string; extension: string; name: string } | null = null;
    if (!unconfigured && allExtensions.length > 0) {
      const ext = allExtensions[Math.floor(Math.random() * allExtensions.length)];
      routeTo = ext;
      if (ext.type === "Dial plan") {
        const plan = dialPlans.find((p) => p.extension === ext.extension);
        if (plan && Array.isArray(plan.assignedPhoneNumbers)) {
          plan.assignedPhoneNumbers.push(number);
        }
      }
    }
    return {
      id: i + 1,
      number,
      name,
      callerId: Math.random() < 0.5 ? "-" : ["Honest Don's", "CCO", "Rene B", "Main Office"][Math.floor(Math.random() * 4)],
      type: "2-way",
      routeTo,
    };
  });

  // Inboxes
  const INBOX_NAMES = [
    "Support", "Sales", "Customer Success", "Billing", "Tech Support", "General Inquiries",
    "VIP Clients", "Marketing", "Product Feedback", "Onboarding", "Renewals", "Escalations",
    "Returns", "Partnerships", "Press", "Legal", "HR", "Recruiting", "IT Helpdesk", "Admin",
    "Logistics", "Procurement", "Compliance", "Events", "Demo Requests", "Account Management",
  ];
  const inboxCount = faker.number.int({ min: 5, max: 15 });
  const usedNames = new Set();
  const phoneNumbersPool = [...phoneNumbers].sort(() => Math.random() - 0.5);
  let phoneIdx = 0;

  const inboxes = Array.from({ length: inboxCount }).map((_, i) => {
    let name = "";
    do {
      name = faker.helpers.arrayElement(INBOX_NAMES);
    } while (usedNames.has(name));
    usedNames.add(name);

    const teamSize = faker.number.int({ min: 2, max: Math.min(8, users.length) });
    const teamUsers = faker.helpers.shuffle(users).slice(0, teamSize);
    const team = teamUsers.map((user) => ({
      ...user,
      initials: getInitials(user.name),
      agent: faker.datatype.boolean(0.7),
      supervisor: faker.datatype.boolean(0.3),
    }));

    const numChannels = faker.datatype.boolean(0.5) ? 0 : faker.number.int({ min: 1, max: 2 });
    const channels = [];
    for (let c = 0; c < numChannels && phoneIdx < phoneNumbersPool.length; c++) {
      const pn = phoneNumbersPool[phoneIdx++];
      channels.push({
        type: "phone",
        number: pn.number,
        name: pn.name,
      });
    }

    return {
      id: i + 1,
      name,
      channels,
      team,
    };
  });

  // Ensure current user is in the first inbox's team
  const currentUser = users.find(u => u.id === CURRENT_USER_ID);
  if (currentUser && inboxes.length > 0) {
      if (!inboxes[0].team.some((member: any) => member.id === CURRENT_USER_ID)) {
          inboxes[0].team.pop();
          inboxes[0].team.push(currentUser);
      }
  }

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