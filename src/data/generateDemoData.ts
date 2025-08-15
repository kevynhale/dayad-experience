import { Faker, en, es, fr, de, pt_BR } from "@faker-js/faker";

export type DemoData = {
  users: any[];
  userGroups: any[];
  inboxes: any[];
  phoneNumbers: any[];
  extensions: any[];
  roles: any[];
  dialPlans: any[];
  products: any[];
};

const CURRENT_USER_ID = 1;

function randomNANPNumber(faker: Faker) {
  const areaCodes = [
    212, 213, 305, 312, 323, 347, 408, 415, 416, 425, 480, 512, 602, 617, 650, 702, 703, 704, 718, 786, 801, 818, 832, 858, 905, 917, 929, 972, 980
  ];
  const area = areaCodes[Math.floor(Math.random() * areaCodes.length)];
  const central = Math.floor(200 + Math.random() * 800);
  const line = Math.floor(1000 + Math.random() * 9000);
  return `+1 ${area} ${central} ${line}`;
}

function getInitials(name: string) {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
}

export function generateDemoData(accountName: string, locale: string = 'en'): DemoData {
  const localeMap: Record<string, any> = {
    en,
    es,
    fr,
    de,
    pt: pt_BR,
  };

  const faker = new Faker({
    locale: localeMap[locale] || en,
  });
  
  faker.seed(accountName.split("").reduce((a, c) => a + c.charCodeAt(0), 0));

  // --- Roles ---
  const ROLES = [
    { name: "Super admin", system: true, description: "All permissions, including managing other admins." },
    { name: "Admin", system: true, description: "All permissions, except managing other admins and managing billing information." },
    { name: "Member", system: true, description: "End user. Cannot access admin console." },
    { name: "Customer Service", system: false, description: "Handles customer support." },
    { name: "QA Tester", system: false, description: "Quality assurance and testing." },
  ];

  // --- Products ---
  const PRODUCT_LIST = [
    {
      name: "GoTo Connect Standard Plus",
      capabilities: ["phone", "video", "monitor", "call"],
      total: 43,
    },
    {
      name: "GoTo Webinar Lite",
      capabilities: ["video", "monitor"],
      total: 5,
    },
  ];

  // --- Users ---
  const users = Array.from({ length: faker.number.int({ min: 30, max: 60 }) }).map((_, i) => ({
    id: i + 1,
    name: faker.person.fullName(),
    email: faker.internet.email(),
    status: faker.helpers.arrayElement(["Active", "Inactive", "Invite sent", "No products"]),
    role: faker.helpers.arrayElement(ROLES.map(r => r.name)),
    userGroups: [],
    products: [],
    capabilities: [],
    extension: faker.number.int({ min: 1000, max: 9999 }).toString(),
    avatar: faker.image.avatar(),
  }));

  // --- User groups ---
  const groupNames = ["Administrators", "Support", "Sales", "QA", "Managers", "Developers"];
  const userGroups = groupNames.map((name, i) => ({
    id: i + 1,
    name,
    color: faker.color.rgb(),
    members: faker.helpers.shuffle(users.map(u => u.id)).slice(0, faker.number.int({ min: 6, max: 16 })),
    managers: [],
  }));

  users.forEach(user => {
    user.userGroups = faker.helpers.shuffle(userGroups.map(g => g.name)).slice(0, faker.number.int({ min: 0, max: 2 }));
  });

  userGroups.forEach(group => {
    group.managers = faker.helpers.shuffle(group.members).slice(0, faker.number.int({ min: 1, max: 3 }));
  });

  // --- Add counts to roles and products ---
  const rolesWithCounts = ROLES.map(role => ({
    ...role,
    users: users.filter(u => u.role === role.name).length,
  }));

  const productsWithCounts = PRODUCT_LIST.map(product => ({
    ...product,
    used: users.filter(u => u.products.includes(product.name)).length,
  }));

  // --- Extensions ---
  const usedExtensions = new Set<string>();
  const generateUniqueExtension = () => {
    let ext: string;
    do {
      ext = faker.number.int({ min: 1000, max: 9999 }).toString();
    } while (usedExtensions.has(ext));
    usedExtensions.add(ext);
    return ext;
  };

  const extensionTypes = ["Direct extension", "Dial plan", "Ring group", "Virtual fax", "Shared voicemail", "Conference bridge"];
  
  const extensions = Array.from({ length: faker.number.int({ min: 80, max: 120 }) }).map(() => {
      const type = faker.helpers.arrayElement(extensionTypes);
      let name;
      let userId = null;
      if (type === 'Direct extension') {
          const user = faker.helpers.arrayElement(users);
          name = user.name;
          userId = user.id;
      } else {
          name = faker.company.name();
      }
      return {
          extension: generateUniqueExtension(),
          name,
          type,
          omitFromDirectory: faker.datatype.boolean(),
          userId, // can be null
      };
  });

  // dialPlans should be a subset of extensions
  const dialPlans = extensions
    .filter(ext => ext.type === "Dial plan")
    .map(ext => ({
        ...ext,
        assignedPhoneNumbers: [],
        callVolume: faker.number.int({ min: 0, max: 100 }),
    }));

  // --- Phone Numbers ---
  const allExtensionsForRouting = extensions.map(e => ({ type: e.type, extension: e.extension, name: e.name }));
  const phoneNumbers = Array.from({ length: faker.number.int({ min: 10, max: 20 }) }).map((_, i) => {
    const number = randomNANPNumber(faker);
    const unconfigured = Math.random() < 0.2;
    let routeTo = null;
    if (!unconfigured && allExtensionsForRouting.length > 0) {
      routeTo = faker.helpers.arrayElement(allExtensionsForRouting);
      if (routeTo.type === "Dial plan") {
        const plan = dialPlans.find(p => p.extension === routeTo.extension);
        if (plan) plan.assignedPhoneNumbers.push(number);
      }
    }
    return {
      id: i + 1,
      number,
      name: number,
      callerId: faker.helpers.arrayElement(["-", faker.company.name(), faker.person.fullName()]),
      type: "2-way",
      routeTo,
    };
  });

  // --- Inboxes ---
  const inboxCount = faker.number.int({ min: 5, max: 15 });
  const phoneNumbersPool = [...phoneNumbers].sort(() => Math.random() - 0.5);
  let phoneIdx = 0;

  const inboxes = Array.from({ length: inboxCount }).map((_, i) => {
    const name = faker.commerce.department();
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
      channels.push({ type: "phone", number: pn.number, name: pn.name });
    }

    return { id: i + 1, name, channels, team };
  });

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
    roles: rolesWithCounts,
    dialPlans,
    products: productsWithCounts,
  };
}