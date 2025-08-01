import { INITIAL_USERS } from "@/data/initialModel";

// Helper to generate a unique 4-digit extension number
function generateUniqueExtensions(count: number): string[] {
  const used = new Set<string>();
  const exts: string[] = [];
  while (exts.length < count) {
    const ext = (Math.floor(1000 + Math.random() * 9000)).toString();
    if (!used.has(ext)) {
      used.add(ext);
      exts.push(ext);
    }
  }
  return exts;
}

// Helper to pick random users
function pickRandomUsers(users: typeof INITIAL_USERS, n: number, excludeIds: number[] = []) {
  const pool = users.filter(u => !excludeIds.includes(u.id));
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

// Generate 20–40 direct extensions
const EXT_COUNT = Math.floor(20 + Math.random() * 21);
const EXT_NUMBERS = generateUniqueExtensions(EXT_COUNT);

const usersPool = [...INITIAL_USERS];
const userCount = usersPool.length;
const assignedCount = Math.floor(EXT_COUNT * 0.8);

type DirectExtensionRow = {
  extension: string;
  name: string;
  primary: typeof INITIAL_USERS[number] | null;
  secondary: typeof INITIAL_USERS[];
  omit: boolean;
  primaryUserId: number | null;
};

const directExtensions: DirectExtensionRow[] = EXT_NUMBERS.map((ext, idx) => {
  if (idx < assignedCount) {
    // Assign to a real user
    const user = usersPool[idx % userCount];
    // 40% chance to have secondaries (1–3)
    let secondaries: typeof INITIAL_USERS = [];
    if (Math.random() < 0.4) {
      secondaries = pickRandomUsers(usersPool, Math.floor(1 + Math.random() * 3), [user.id]);
    }
    return {
      extension: ext,
      name: user.name,
      primary: user,
      secondary: secondaries,
      omit: Math.random() < 0.2,
      primaryUserId: user.id,
    };
  } else {
    // Unassigned
    return {
      extension: ext,
      name: `Unassigned ext ${ext}`,
      primary: null,
      secondary: [],
      omit: Math.random() < 0.2,
      primaryUserId: null,
    };
  }
});

// Build a mapping from userId to extension number for primary assignments
const userIdToExtension: Record<number, string> = {};
for (const row of directExtensions) {
  if (row.primaryUserId) {
    userIdToExtension[row.primaryUserId] = row.extension;
  }
}

export { directExtensions, userIdToExtension };