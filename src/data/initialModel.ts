import { faker } from "@faker-js/faker";

// --- Roles ---
export const INITIAL_ROLES = [
  { name: "Super admin", system: true, description: "All permissions, including managing other admins." },
  { name: "Admin", system: true, description: "All permissions, except managing other admins and managing billing information." },
  { name: "Member", system: true, description: "End user. Cannot access admin console." },
  { name: "Customer Service", system: false, description: "Handles customer support." },
  { name: "QA Tester", system: false, description: "Quality assurance and testing." },
];

// --- Products ---
export const PRODUCT_LIST = [
  {
    name: "GoTo Connect Standard Plus",
    desc: "Voice software for phones with low usage.",
    id: "goto-connect-standard-plus",
    capabilities: ["phone", "video", "monitor", "call"],
  },
  {
    name: "GoTo Webinar Lite",
    desc: "Easily host engaging events.",
    id: "goto-webinar-lite",
    capabilities: ["video", "monitor"],
  },
];

// --- User Groups ---
const GROUP_COLORS = [
  "#60a5fa", "#fbbf24", "#34d399", "#f87171", "#f472b6", "#818cf8"
];
const GROUP_NAMES = [
  "Administrators",
  "Support",
  "Sales",
  "QA",
  "Managers",
  "Developers"
];
export type UserGroup = {
  id: number;
  name: string;
  color: string;
  members: number[];
  managers: number[];
};
export const INITIAL_USER_GROUPS: UserGroup[] = GROUP_NAMES.map((name, i) => ({
  id: i + 1,
  name,
  color: GROUP_COLORS[i % GROUP_COLORS.length],
  members: [],
  managers: [],
}));

// --- Users ---
export type UserType = {
  id: number;
  name: string;
  email: string;
  status: string;
  role: string;
  userGroups: string[];
  products: string[]; // product IDs
  capabilities: string[];
  extension: string;
  avatar: string;
};

const statuses = ["Active", "Inactive", "Invite sent", "No products"];
const capabilitiesList = ["video", "monitor", "call"]; // phone is always included if user has product

// Helper to pick random elements
function pickRandom<T>(arr: T[], min: number, max: number) {
  const n = faker.number.int({ min, max });
  const shuffled = faker.helpers.shuffle(arr);
  return shuffled.slice(0, n);
}

// --- Generate Users ---
// Assign roles from INITIAL_ROLES only
const roleNames = INITIAL_ROLES.map(r => r.name);
const productIds = PRODUCT_LIST.map(p => p.id);

export const INITIAL_USERS: UserType[] = Array.from({ length: 56 }).map((_, i) => {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const name = `${firstName} ${lastName}`;
  const email = faker.internet.email({ firstName, lastName }).toLowerCase();
  const status = faker.helpers.arrayElement(statuses);
  const role = faker.helpers.arrayElement(roleNames);
  const extension = faker.number.int({ min: 1000, max: 9999 }).toString();
  const avatar = faker.datatype.boolean() ? faker.image.avatar() : "";
  const userGroups = pickRandom(GROUP_NAMES, 0, 2);

  // Assign products: about 75% get "GoTo Connect Standard Plus", 20% get "GoTo Webinar Lite", some get both, some get none
  let products: string[] = [];
  if (faker.number.int({ min: 1, max: 100 }) <= 75) {
    products.push("goto-connect-standard-plus");
  }
  if (faker.number.int({ min: 1, max: 100 }) <= 20) {
    products.push("goto-webinar-lite");
  }
  products = Array.from(new Set(products));

  // Capabilities: if user has "GoTo Connect Standard Plus", always gets "phone", and random of the others
  let capabilities: string[] = [];
  if (products.includes("goto-connect-standard-plus")) {
    capabilities = ["phone", ...pickRandom(capabilitiesList, 0, 3)];
  } else if (products.includes("goto-webinar-lite")) {
    // Only video/monitor for webinar lite
    capabilities = pickRandom(["video", "monitor"], 1, 2);
  }

  // If no products, no capabilities
  if (products.length === 0) {
    capabilities = [];
  }

  return {
    id: i + 1,
    name,
    email,
    status,
    role,
    userGroups,
    products,
    capabilities,
    extension,
    avatar,
  };
});

// --- Assign users to user groups as members/managers ---
INITIAL_USER_GROUPS.forEach((group) => {
  // Pick 6–16 members and 1–3 managers from users
  const memberIds = pickRandom(
    INITIAL_USERS.map((u) => u.id),
    6,
    16
  );
  const managerIds = pickRandom(memberIds, 1, Math.min(3, memberIds.length));
  group.members = memberIds;
  group.managers = managerIds;
});

// --- Update users' userGroups to match group assignments ---
INITIAL_USERS.forEach((user) => {
  user.userGroups = INITIAL_USER_GROUPS
    .filter((g) => g.members.includes(user.id))
    .map((g) => g.name);
});

// --- Add user counts to roles ---
export const INITIAL_ROLES_WITH_COUNTS = INITIAL_ROLES.map(role => ({
  ...role,
  users: INITIAL_USERS.filter(u => u.role === role.name).length,
}));

// --- Add product user counts for Products page ---
export const PRODUCT_LICENSE_COUNTS = PRODUCT_LIST.map(product => ({
  ...product,
  used: INITIAL_USERS.filter(u => u.products.includes(product.id)).length,
  total: 56, // For demo, total licenses = total users
}));