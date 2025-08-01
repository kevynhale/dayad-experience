import { faker } from "@faker-js/faker";
import { INITIAL_USERS } from "@/data/initialModel";

// Helper to generate a unique extension number (4-5 digits, string, not in usedExts)
function generateUniqueExtension(usedExts: Set<string>): string {
  let ext: string;
  do {
    ext = faker.number.int({ min: 1000, max: 99999 }).toString().padStart(4, "0");
  } while (usedExts.has(ext));
  usedExts.add(ext);
  return ext;
}

// Direct extensions: use actual users
const usedExtensions = new Set<string>();
const directExtensions = INITIAL_USERS.map(user => {
  usedExtensions.add(user.extension);
  return {
    extension: user.extension,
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

const ringGroups = generateExtensions("Ring group", ringGroupsCount);
const virtualFax = generateExtensions("Virtual fax", virtualFaxCount);
const sharedVoicemail = generateExtensions("Shared voicemail", sharedVoicemailCount);
const conferenceBridges = generateExtensions("Conference bridge", conferenceBridgesCount);

// Combine all
export const ALL_EXTENSIONS_MODEL = [
  ...directExtensions,
  ...ringGroups,
  ...virtualFax,
  ...sharedVoicemail,
  ...conferenceBridges,
];