import { directExtensions } from "@/data/extensionUserLinkModel";
import { DIAL_PLANS_MODEL, RING_GROUPS_MODEL, VIRTUAL_FAX_MODEL, SHARED_VOICEMAIL_MODEL, CONFERENCE_BRIDGES_MODEL } from "@/data/extensionsModel";

// Helper to generate a random North American phone number
function randomNANPNumber() {
  const areaCodes = [
    212, 213, 305, 312, 323, 347, 408, 415, 416, 425, 480, 512, 602, 617, 650, 702, 703, 704, 718, 786, 801, 818, 832, 858, 905, 917, 929, 972, 980
  ];
  const area = areaCodes[Math.floor(Math.random() * areaCodes.length)];
  const central = Math.floor(200 + Math.random() * 800);
  const line = Math.floor(1000 + Math.random() * 9000);
  return `+1 ${area} ${central} ${line}`;
}

// Gather all extension options
const EXTENSION_TYPES = [
  { type: "Direct extension", list: directExtensions },
  { type: "Dial plan", list: DIAL_PLANS_MODEL },
  { type: "Ring group", list: RING_GROUPS_MODEL },
  { type: "Virtual fax", list: VIRTUAL_FAX_MODEL },
  { type: "Shared voicemail", list: SHARED_VOICEMAIL_MODEL },
  { type: "Conference bridge", list: CONFERENCE_BRIDGES_MODEL },
];

// Flatten all extensions with type
const allExtensions: { type: string; extension: string; name: string }[] = [];
for (const { type, list } of EXTENSION_TYPES) {
  for (const ext of list) {
    allExtensions.push({
      type,
      extension: ext.extension,
      name: ext.name,
    });
  }
}

// --- DIAL PLAN LINKAGE LOGIC ---
// We'll mutate DIAL_PLANS_MODEL to add assigned phone numbers
// (Each dial plan gets an assignedPhoneNumbers: string[] property)
for (const plan of DIAL_PLANS_MODEL) {
  if (!Array.isArray(plan.assignedPhoneNumbers)) {
    plan.assignedPhoneNumbers = [];
  }
}

// Generate 10–20 phone numbers
const count = Math.floor(10 + Math.random() * 11);
const phoneNumbers = Array.from({ length: count }).map((_, i) => {
  const number = randomNANPNumber();
  const name = number;
  // 20% chance to be unconfigured
  const unconfigured = Math.random() < 0.2;
  let routeTo: { type: string; extension: string; name: string } | null = null;
  if (!unconfigured) {
    // Pick a random extension
    const ext = allExtensions[Math.floor(Math.random() * allExtensions.length)];
    routeTo = ext;
    // If it's a dial plan, add this number to its assignedPhoneNumbers
    if (ext.type === "Dial plan") {
      const plan = DIAL_PLANS_MODEL.find(p => p.extension === ext.extension);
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
    routeTo, // null if unconfigured
  };
});

export type PhoneNumberRow = {
  id: number;
  number: string;
  name: string;
  callerId: string;
  type: string;
  routeTo: { type: string; extension: string; name: string } | null;
};

export const PHONE_NUMBERS: PhoneNumberRow[] = phoneNumbers;