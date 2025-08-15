import { faker } from "@faker-js/faker";
import { INITIAL_USERS } from "@/data/initialModel";

// Helper to generate a unique 4-digit extension number (string, not in usedExts)
function generateUniqueExtension(usedExts: Set<string>): string {
  let ext: string;
  do {
    ext = faker.number.int({ min: 1000, max: 9999 }).toString();
  } while (usedExts.has(ext));
  usedExts.add(ext);
  return ext;
}

// Direct extensions: use actual users, but ensure 4-digit extension
const usedExtensions = new Set<string>();
const directExtensions = INITIAL_USERS.map(user => {
  // If user.extension is not 4 digits, generate a new one
  let ext = user.extension;
  if (!/^\d{4}$/.test(ext)) {
    ext = generateUniqueExtension(usedExtensions);
  } else {
    usedExtensions.add(ext);
  }
  return {
    extension: ext,
    name: user.name,
    type: "Direct extension",
    omitFromDirectory: faker.datatype.boolean(),
    userId: user.id,
  };
});

// Helper to generate random extension objects
function generateExtensions(type: string, count: number): any[] {
  const arr = [];
  for (let i = 0; i < count; i++) {
    arr.push({
      extension: generateUniqueExtension(usedExtensions),
      name: faker.person.fullName(),
      type,
      omitFromDirectory: faker.datatype.boolean(),
    });
  }
  return arr;
}

// Generate counts per your requirements
const ringGroupsCount = faker.number.int({ min: 10, max: 20 });
const virtualFaxCount = faker.number.int({ min: 5, max: 10 });
const sharedVoicemailCount = faker.number.int({ min: 5, max: 10 });
const conferenceBridgesCount = faker.number.int({ min: 1, max: 5 });
const dialPlansCount = faker.number.int({ min: 10, max: 20 });

export type DialPlan = {
  extension: string;
  name: string;
  type: "Dial plan";
  omitFromDirectory: boolean;
  assignedPhoneNumbers?: string[];
};

// --- DIAL PLANS: Randomly generate 10-20 dial plans with 4-digit extensions ---
export const DIAL_PLANS_MODEL: DialPlan[] = Array.from({ length: dialPlansCount }).map(() => ({
  extension: generateUniqueExtension(usedExtensions),
  name: faker.company.name(),
  type: "Dial plan",
  omitFromDirectory: faker.datatype.boolean(),
}));

// --- RING GROUPS ---
export const RING_GROUPS_MODEL = generateExtensions("Ring group", ringGroupsCount);

// --- VIRTUAL FAX ---
export const VIRTUAL_FAX_MODEL = generateExtensions("Virtual fax", virtualFaxCount);

// --- SHARED VOICEMAIL ---
export const SHARED_VOICEMAIL_MODEL = generateExtensions("Shared voicemail", sharedVoicemailCount);

// --- CONFERENCE BRIDGES ---
export const CONFERENCE_BRIDGES_MODEL = generateExtensions("Conference bridge", conferenceBridgesCount);

// Combine all
export const ALL_EXTENSIONS_MODEL = [
  ...directExtensions,
  ...DIAL_PLANS_MODEL,
  ...RING_GROUPS_MODEL,
  ...VIRTUAL_FAX_MODEL,
  ...SHARED_VOICEMAIL_MODEL,
  ...CONFERENCE_BRIDGES_MODEL,
];