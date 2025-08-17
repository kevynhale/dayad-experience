import { Faker, en, es, pt_BR, fr, de } from "@faker-js/faker";
import i18n from "@/i18n";
import { CustomizationConfig, initialCustomizationConfig } from "@/context/DataCustomizationContext";
import { Product } from "@/components/ProductLabel";
import { Contact } from "@/data/contactsModel";
import { generateContactGroups, ContactGroup } from "@/data/contactGroupsModel";
import { generateCustomFields, CustomField } from "@/data/customFieldsModel";
import { generateChatAssistants, ChatAssistant } from "@/data/chatAssistantsModel";
import { Presence } from "./initialModel";

export const INDUSTRIES = ['Tech', 'Healthcare', 'Finance', 'Retail', 'Manufacturing', 'Automotive', 'Dentistry'];

export type DemoData = {
  industry: string;
  users: any[];
  userGroups: any[];
  inboxes: any[];
  phoneNumbers: any[];
  extensions: any[];
  roles: any[];
  dialPlans: any[];
  contacts: Contact[];
  contactGroups: ContactGroup[];
  customFields: CustomField[];
  chatAssistants: ChatAssistant[];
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

const presences: Presence[] = ["Available", "Busy", "Do not disturb", "Appear offline"];

export function generateDemoData(accountName: string, fakerLocale: string = 'en', industry?: string, config: CustomizationConfig = initialCustomizationConfig): DemoData {
  const faker = new Faker({
    locale: [localeMap[fakerLocale as keyof typeof localeMap] || en],
  });
  faker.seed(accountName.split("").reduce((a, c) => a + c.charCodeAt(0), 0));

  const selectedIndustry = industry || faker.helpers.arrayElement(INDUSTRIES);

  const industryData = {
    Tech: { inboxNames: ['Tech Support', 'Engineering', 'Product Feedback', 'Sales Inquiries', 'DevOps Alerts', 'API Support', 'Beta Program'] },
    Healthcare: { inboxNames: ['Patient Support', 'Appointments', 'Billing', 'Pharmacy', 'New Patient Registration', 'Medical Records', 'Referrals'] },
    Finance: { inboxNames: ['Client Services', 'Wealth Management', 'Accounting', 'Compliance', 'Loan Applications', 'Fraud Alerts', 'New Accounts'] },
    Retail: { inboxNames: ['Customer Service', 'Online Orders', 'Returns', 'Store Inquiries', 'Loyalty Program', 'Product Stock', 'Feedback'] },
    Manufacturing: { inboxNames: ['Logistics', 'Quality Assurance', 'Order Fulfillment', 'Supplier Relations', 'Maintenance Requests', 'Safety Reports', 'Shipping'] },
    Automotive: { inboxNames: ['Sales Department', 'Service Center', 'Parts Department', 'Financing', 'Collision Center', 'Customer Relations'] },
    Dentistry: { inboxNames: ['Front Desk', 'New Patients', 'Billing & Insurance', 'Orthodontics', 'Oral Surgery Inquiries', 'Hygiene Appointments'] }
  };
  const currentIndustryData = industryData[selectedIndustry as keyof typeof industryData] || industryData.Tech;

  const lang = i18n.language;
  const groupNames = i18n.t('demoData.groupNames', { lng: lang, returnObjects: true }) as string[];
  const rolesData = i18n.t('demoData.roles', { lng: lang, returnObjects: true }) as { name: string; system: boolean; description: string }[];
  
  const users = Array.from({ length: faker.number.int({ min: 30, max: 60 }) }).map((_, i) => ({
    id: i + 1,
    name: faker.person.fullName(),
    email: faker.internet.email(),
    status: faker.helpers.arrayElement(["Active", "Inactive", "Invite sent", "No products"]),
    role: faker.helpers.arrayElement(rolesData.map(r => r.name)),
    userGroups: [],
    products: [],
    capabilities: [] as Product[],
    extension: "",
    avatar: faker.image.avatar(),
    presence: undefined as Presence | undefined,
  }));

  // Assign capabilities based on config
  const { addons } = config;
  const availableCapabilities: Product[] = [];
  if (addons.phone) availableCapabilities.push("Phone");
  if (addons.customerEngagementTier === 'standard') availableCapabilities.push("Customer Engagement Standard");
  if (addons.customerEngagementTier === 'pro') availableCapabilities.push("Customer Engagement Pro");
  if (addons.customerEngagementTier === 'contactCenter') availableCapabilities.push("Contact Center Complete");
  if (addons.meetings) availableCapabilities.push("Meetings");
  if (addons.webinars) availableCapabilities.push("GoTo Webinar");
  if (addons.attendantConsole) availableCapabilities.push("Attendant Console");

  users.forEach(user => {
    if (user.id === CURRENT_USER_ID) {
      user.capabilities = [...availableCapabilities];
    } else {
      const userCapabilities: Product[] = [];
      if (addons.phone && faker.datatype.boolean()) {
        userCapabilities.push("Phone");
        availableCapabilities.forEach(cap => {
          if (cap !== "Phone" && faker.datatype.boolean(0.5)) {
            userCapabilities.push(cap);
          }
        });
      }
      user.capabilities = userCapabilities;
    }

    if (user.capabilities.includes("Phone")) {
      user.extension = faker.number.int({ min: 1000, max: 9999 }).toString();
      user.presence = faker.helpers.arrayElement(presences);
    }
  });

  const userGroups = groupNames.map((name, i) => ({
    id: i + 1,
    name,
    color: faker.color.rgb(),
    members: faker.helpers.shuffle(users.map(u => u.id)).slice(0, faker.number.int({ min: 6, max: 16 })),
    managers: [],
  }));

  const extensions = users
    .filter(u => u.extension)
    .map(u => ({
      extension: u.extension,
      name: u.name,
      type: "Direct extension",
      omitFromDirectory: faker.datatype.boolean(),
    }));

  const dialPlans = Array.from({ length: faker.number.int({ min: 10, max: 20 }) }).map(() => ({
    extension: faker.number.int({ min: 1000, max: 9999 }).toString(),
    name: faker.company.name(),
    type: "Dial plan",
    omitFromDirectory: faker.datatype.boolean(),
    assignedPhoneNumbers: [],
    callVolume: faker.number.int({ min: 0, max: 100 }),
  }));

  const roles = rolesData;

  users.forEach(user => {
    user.userGroups = faker.helpers.shuffle(userGroups.map(g => g.name)).slice(0, faker.number.int({ min: 0, max: 2 }));
  });

  userGroups.forEach(group => {
    group.managers = faker.helpers.shuffle(group.members).slice(0, faker.number.int({ min: 1, max: 3 }));
  });

  const allExtensions: { type: string; extension: string; name: string }[] = [
    ...dialPlans.map((p) => ({ type: "Dial plan", extension: p.extension, name: p.name })),
    ...extensions.map((e) => ({ type: e.type || "Extension", extension: e.extension, name: e.name })),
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
      callerId: Math.random() < 0.5 ? "-" : faker.company.name(),
      type: "2-way",
      routeTo,
    };
  });

  const inboxConfig = config.resourceConfig['Inbox'];
  const inboxCount = faker.number.int({ min: inboxConfig.min || 3, max: inboxConfig.max || 7 });
  const usedNames = new Set();
  const phoneNumbersPool = [...phoneNumbers].sort(() => Math.random() - 0.5);
  let phoneIdx = 0;

  const usersWithCE = users.filter(u => u.capabilities.some(c => c.includes('Customer Engagement') || c.includes('Contact Center')));

  const chatAssistants = generateChatAssistants(faker, selectedIndustry);

  const inboxes = Array.from({ length: inboxCount }).map((_, i) => {
    let name = "";
    do {
      name = faker.helpers.arrayElement(currentIndustryData.inboxNames);
    } while (usedNames.has(name));
    usedNames.add(name);

    const teamSize = faker.number.int({ min: inboxConfig.userRange?.min || 2, max: Math.min(inboxConfig.userRange?.max || 8, usersWithCE.length) });
    const teamUsers = faker.helpers.shuffle(usersWithCE).slice(0, teamSize);
    const team = teamUsers.map((user) => ({
      ...user,
      initials: getInitials(user.name),
      agent: faker.datatype.boolean(0.7),
      supervisor: faker.datatype.boolean(0.3),
    }));

    const numChannels = faker.number.int({ min: inboxConfig.channelRange?.min || 0, max: inboxConfig.channelRange?.max || 2 });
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
      settings: {
        general: {
          allowMoveConversation: faker.datatype.boolean(),
        },
        assignments: {
          requireAssignment: faker.datatype.boolean(),
          autoAssignFairly: faker.datatype.boolean(),
          viewOthersConversations: faker.datatype.boolean(),
          assignToOthers: faker.datatype.boolean(),
        },
        afterHours: {
          enabled: faker.datatype.boolean(),
        },
        chatAssistant: {
          enabled: faker.datatype.boolean(),
          assistantId: faker.datatype.boolean(0.3) && chatAssistants.length > 0 ? faker.helpers.arrayElement(chatAssistants).id : null,
        },
        satisfactionSurvey: {
          enabled: faker.datatype.boolean(),
        },
        readingTyping: {
          showUserReads: faker.datatype.boolean(),
          showTeamReads: faker.datatype.boolean(),
          showTeamTyping: faker.datatype.boolean(),
          showUserTyping: faker.datatype.boolean(),
          autoResolveOnOptOut: faker.datatype.boolean(),
        },
        coBrowsing: {
          enabled: faker.datatype.boolean(),
        },
        aiAnalysis: {
          enabled: faker.datatype.boolean(),
        },
      },
    };
  });

  const currentUser = users.find(u => u.id === CURRENT_USER_ID);
  if (currentUser && inboxes.length > 0) {
      if (!inboxes[0].team.some((member: any) => member.id === CURRENT_USER_ID)) {
          inboxes[0].team.pop();
          inboxes[0].team.push(currentUser);
      }
  }

  const customFields = generateCustomFields(faker);

  const generateContacts = (count: number, type: 'Shared' | 'Private'): Contact[] => {
    return Array.from({ length: count }).map((_, i) => {
        const firstName = faker.person.firstName();
        const lastName = faker.person.lastName();
        const name = `${firstName} ${lastName}`;
        
        const contactCustomFields: Record<string, string> = {};
        if (customFields.length > 0) {
            const numFieldsToAssign = faker.number.int({ min: 0, max: customFields.length });
            faker.helpers.shuffle(customFields).slice(0, numFieldsToAssign).forEach(field => {
                let value = '';
                switch (field.type) {
                    case 'Text': value = faker.lorem.words(3); break;
                    case 'Date': value = faker.date.past().toLocaleDateString(); break;
                    case 'Yes/No': value = faker.helpers.arrayElement(['Yes', 'No']); break;
                    case 'Link': value = faker.internet.url(); break;
                }
                contactCustomFields[field.id] = value;
            });
        }

        return {
            id: faker.string.uuid(),
            name,
            type,
            phone: faker.phone.number().split('x')[0].trim(),
            email: faker.internet.email({ firstName, lastName }).toLowerCase(),
            avatar: faker.image.avatar(),
            customFields: contactCustomFields,
            favorite: faker.datatype.boolean(0.2),
            presence: faker.helpers.arrayElement(presences),
        };
    });
  }

  const companyContacts: Contact[] = users.map(user => ({
    id: `user-${user.id}`,
    name: user.name,
    type: 'Company',
    phone: user.extension,
    email: user.email,
    avatar: user.avatar,
    favorite: faker.datatype.boolean(0.1),
    presence: user.presence,
  }));

  const contacts = [
    ...companyContacts,
    ...generateContacts(faker.number.int({ min: 20, max: 30 }), 'Shared'),
    ...generateContacts(faker.number.int({ min: 5, max: 15 }), 'Private')
  ];

  const contactGroups = generateContactGroups(faker, users, contacts);

  return {
    industry: selectedIndustry,
    users,
    userGroups,
    inboxes,
    phoneNumbers,
    extensions,
    roles,
    dialPlans,
    contacts,
    contactGroups,
    customFields,
    chatAssistants,
  };
}