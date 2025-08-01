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
function generateExtensions(type: string, min: number, max: number): any[] {
  const count = faker.number.int({ min, max });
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

const dialPlans = generateExtensions("Dial plan", 10, 100);
const ringGroups = generateExtensions("Ring group", 10, 100);
const virtualFax = generateExtensions("Virtual fax", 10, 100);
const sharedVoicemail = generateExtensions("Shared voicemail", 10, 100);
const conferenceBridges = generateExtensions("Conference bridge", 10, 100);

// Combine all
export const ALL_EXTENSIONS_MODEL = [
  ...directExtensions,
  ...dialPlans,
  ...ringGroups,
  ...virtualFax,
  ...sharedVoicemail,
  ...conferenceBridges,
];