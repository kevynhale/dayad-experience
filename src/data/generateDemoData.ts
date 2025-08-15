import { faker as fakerEN } from '@faker-js/faker/locale/en';
import { faker as fakerES } from '@faker-js/faker/locale/es';
import { faker as fakerPT_BR } from '@faker-js/faker/locale/pt_BR';
import { faker as fakerFR } from '@faker-js/faker/locale/fr';
import { faker as fakerDE } from '@faker-js/faker/locale/de';

const fakerInstances = {
  en: fakerEN,
  es: fakerES,
  pt_BR: fakerPT_BR,
  fr: fakerFR,
  de: fakerDE,
};

function getFaker(locale: string) {
  return fakerInstances[locale as keyof typeof fakerInstances] || fakerEN;
}

export type UserType = {
  id: number;
  name: string;
  email: string;
  status: string;
  role: string;
  userGroups: string[];
  products: string[];
  capabilities: string[];
  extension: string;
  avatar: string;
};

export type UserGroup = {
  id: number;
  name: string;
  color: string;
  members: number[];
  managers: number[];
};

export type DialPlan = {
  extension: string;
  name: string;
  type: "Dial plan";
  omitFromDirectory: boolean;
  assignedPhoneNumbers?: string[];
  callVolume?: number;
};

export type DemoData = {
  users: UserType[];
  userGroups: UserGroup[];
  roles: any[];
  products: any[];
  directExtensions: any[];
  dialPlans: DialPlan[];
  ringGroups: any[];
  virtualFaxes: any[];
  sharedVoicemails: any[];
  conferenceBridges: any[];
  allExtensions: any[];
  phoneNumbers: any[];
  inboxes: any[];
};

const CURRENT_USER_ID = 1;

function randomNANPNumber(faker: any) {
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

export function generateDemoData(accountName: string, fakerLocale: string = 'en'): DemoData {
  const faker = getFaker(fakerLocale);
  faker.seed(accountName.split("").reduce((a, c) => a + c.charCodeAt(0), 0));

  // --- Roles ---
  const roles = [
    { name: "Super admin", system: true, description: "All permissions, including managing other admins." },
    { name: "Admin", system: true, description: "All permissions, except managing other admins and managing billing information." },
    { name: "Member", system: true, description: "End user. Cannot access admin console." },
    { name: "Customer Service", system: false, description: "Handles customer support." },
    { name: "QA Tester", system: false, description: "Quality assurance and testing." },
  ];

  // --- Products ---
  const products = [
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
  const statuses = ["Active", "Inactive", "Invite sent", "No products"];
  const roleNames = roles.map(r => r.name);
  const users: UserType[] = Array.from({ length: 56 }).map((_, i) => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const name = `${firstName} ${lastName}`;
    const email = faker.internet.email({ firstName, lastName }).toLowerCase();
    const status = faker.helpers.arrayElement(statuses);
    const role = faker.helpers.arrayElement(roleNames);
    const extension = faker.number.int({ min: 1000, max: 9999 }).toString();
    const avatar = faker.datatype.boolean() ? faker.image.avatar() : "";
    return {
      id: i + 1, name, email, status, role, userGroups: [], products: [], capabilities: [], extension, avatar,
    };
  });

  // --- User Groups ---
  const GROUP_COLORS = ["#60a5fa", "#fbbf24", "#34d399", "#f87171", "#f472b6", "#818cf8"];
  const GROUP_NAMES = ["Administrators", "Support", "Sales", "QA", "Managers", "Developers"];
  const userGroups: UserGroup[] = GROUP_NAMES.map((name, i) => ({
    id: i + 1, name, color: GROUP_COLORS[i % GROUP_COLORS.length], members: [], managers: [],
  }));

  userGroups.forEach((group) => {
    const memberIds = faker.helpers.shuffle(users.map(u => u.id)).slice(0, faker.number.int({ min: 6, max: 16 }));
    group.members = memberIds;
    group.managers = faker.helpers.shuffle(memberIds).slice(0, faker.number.int({ min: 1, max: Math.min(3, memberIds.length) }));
  });

  users.forEach((user) => {
    user.userGroups = userGroups.filter((g) => g.members.includes(user.id)).map((g) => g.name);
  });

  // --- Extensions ---
  const usedExtensions = new Set<string>();
  const generateUniqueExtension = (): string => {
    let ext: string;
    do {
      ext = faker.number.int({ min: 1000, max: 9999 }).toString();
    } while (usedExtensions.has(ext));
    usedExtensions.add(ext);
    return ext;
  };

  const directExtensions = users.map(user => {
    let ext = user.extension;
    if (!/^\d{4}$/.test(ext) || usedExtensions.has(ext)) {
      ext = generateUniqueExtension();
    }
    usedExtensions.add(ext);
    return { extension: ext, name: user.name, type: "Direct extension", omitFromDirectory: faker.datatype.boolean(), userId: user.id };
  });

  const generateOtherExtensions = (type: string, count: number) => Array.from({ length: count }).map(() => ({
    extension: generateUniqueExtension(), name: faker.company.name(), type, omitFromDirectory: faker.datatype.boolean(),
  }));

  const dialPlans: DialPlan[] = generateOtherExtensions("Dial plan", faker.number.int({ min: 10, max: 20 })).map(e => ({ ...e, callVolume: faker.number.int({ min: 0, max: 100 }) }));
  const ringGroups = generateOtherExtensions("Ring group", faker.number.int({ min: 10, max: 20 }));
  const virtualFaxes = generateOtherExtensions("Virtual fax", faker.number.int({ min: 5, max: 10 }));
  const sharedVoicemails = generateOtherExtensions("Shared voicemail", faker.number.int({ min: 5, max: 10 }));
  const conferenceBridges = generateOtherExtensions("Conference bridge", faker.number.int({ min: 1, max: 5 }));

  const allExtensions = [...directExtensions, ...dialPlans, ...ringGroups, ...virtualFaxes, ...sharedVoicemails, ...conferenceBridges];

  // --- Phone Numbers ---
  const phoneNumbers = Array.from({ length: faker.number.int({ min: 10, max: 20 }) }).map((_, i) => {
    const number = randomNANPNumber(faker);
    const unconfigured = Math.random() < 0.2;
    let routeTo: any = null;
    if (!unconfigured && allExtensions.length > 0) {
      routeTo = faker.helpers.arrayElement(allExtensions);
      if (routeTo.type === "Dial plan") {
        const plan = dialPlans.find(p => p.extension === routeTo.extension);
        if (plan) {
          if (!plan.assignedPhoneNumbers) plan.assignedPhoneNumbers = [];
          plan.assignedPhoneNumbers.push(number);
        }
      }
    }
    return {
      id: i + 1, number, name: number, callerId: faker.helpers.arrayElement(["-", "Honest Don's", "CCO", "Rene B", "Main Office"]), type: "2-way", routeTo,
    };
  });

  // --- Inboxes ---
  const INBOX_NAMES = ["Support", "Sales", "Customer Success", "Billing", "Tech Support", "General Inquiries"];
  const inboxes = Array.from({ length: faker.number.int({ min: 5, max: 15 }) }).map((_, i) => {
    const name = faker.helpers.arrayElement(INBOX_NAMES.filter(n => !usedExtensions.has(n)));
    usedExtensions.add(name);
    const teamUsers = faker.helpers.shuffle(users).slice(0, faker.number.int({ min: 2, max: 8 }));
    const team = teamUsers.map(user => ({ ...user, initials: getInitials(user.name), agent: faker.datatype.boolean(0.7), supervisor: faker.datatype.boolean(0.3) }));
    const channels = faker.datatype.boolean(0.5) ? [] : faker.helpers.shuffle(phoneNumbers).slice(0, faker.number.int({ min: 1, max: 2 })).map(pn => ({ type: "phone", number: pn.number, name: pn.name }));
    return { id: i + 1, name, channels, team };
  });

  const currentUser = users.find(u => u.id === CURRENT_USER_ID);
  if (currentUser && inboxes.length > 0 && !inboxes[0].team.some((m: any) => m.id === CURRENT_USER_ID)) {
    inboxes[0].team.pop();
    inboxes[0].team.push(currentUser);
  }

  return {
    users, userGroups, roles, products, directExtensions, dialPlans, ringGroups, virtualFaxes, sharedVoicemails, conferenceBridges, allExtensions, phoneNumbers, inboxes,
  };
}