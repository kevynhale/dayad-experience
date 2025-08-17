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
    capabilities: ["phone", "video", "monitor", "call"],
    total: 43, // for demo, can be changed
  },
  {
    name: "GoTo Webinar Lite",
    capabilities: ["video", "monitor"],
    total: 5,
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
export type Presence = "Available" | "Busy" | "Do not disturb" | "Appear offline";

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
  presence?: Presence;
};

const statuses = ["Active", "Inactive", "Invite sent", "No products"];
const presences: Presence[] = ["Available", "Busy", "Do not disturb", "Appear offline"];

// Helper to pick random elements
function pickRandom<T>(arr: T[], min: number, max: number) {
  const n = faker.number.int({ min, max });
  const shuffled = faker.helpers.shuffle(arr);
  return shuffled.slice(0, n);
}

// --- Generate Users ---
// Assign roles from INITIAL_ROLES only
const roleNames = INITIAL_ROLES.map(r => r.name);
export const INITIAL_USERS: UserType[] = Array.from({ length: 56 }).map((_, i) => {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const name = `${firstName} ${lastName}`;
  const email = faker.internet.email({ firstName, lastName }).toLowerCase();
  const status = faker.helpers.arrayElement(statuses);
  const role = faker.helpers.arrayElement(roleNames);
  const avatar = faker.datatype.boolean() ? faker.image.avatar() : "";
  const userGroups = pickRandom(GROUP_NAMES, 0, 2);

  // Assign products: most users get "GoTo Connect Standard Plus", a few get "GoTo Webinar Lite"
  let products: string[] = [];
  if (i < 43) {
    products = ["GoTo Connect Standard Plus"];
    // 20% of these also get Webinar Lite
    if (i < 10) products.push("GoTo Webinar Lite");
  } else if (i < 48) {
    products = ["GoTo Webinar Lite"];
  } // else, no product

  // Capabilities: only if user has a product
  let capabilities: string[] = [];
  if (products.includes("GoTo Connect Standard Plus")) {
    // Always phone, maybe others
    capabilities = ["phone"];
    if (faker.datatype.boolean()) capabilities.push("video");
    if (faker.datatype.boolean()) capabilities.push("monitor");
    if (faker.datatype.boolean()) capabilities.push("call");
  } else if (products.includes("GoTo Webinar Lite")) {
    // Webinar Lite: video and monitor only
    capabilities = ["video", "monitor"];
  }

  let extension = "";
  let presence: Presence | undefined = undefined;

  // A user only gets an extension and presence if they have the "phone" capability.
  if (capabilities.includes("phone")) {
    extension = faker.number.int({ min: 1000, max: 9999 }).toString();
    presence = faker.helpers.arrayElement(presences);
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
    presence,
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

// --- Add product license usage counts ---
export const PRODUCT_LICENSE_COUNTS = PRODUCT_LIST.map(product => ({
  ...product,
  used: INITIAL_USERS.filter(u => u.products.includes(product.name)).length,
}));