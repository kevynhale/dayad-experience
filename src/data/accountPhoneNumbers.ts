import { DemoData } from "./generateDemoData";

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

export function generateAccountPhoneNumbers(data: DemoData) {
  // Gather all dial plans and extensions from the account context
  const dialPlans = data.dialPlans || [];
  const extensions = data.extensions || [];

  // Compose all extension options (for routing)
  const allExtensions: { type: string; extension: string; name: string }[] = [
    ...dialPlans.map((p) => ({
      type: "Dial plan",
      extension: p.extension,
      name: p.name,
    })),
    ...extensions.map((e) => ({
      type: e.type || "Extension",
      extension: e.extension,
      name: e.name,
    })),
  ];

  // Generate 10–20 phone numbers, linking to random dial plans/extensions
  const count = Math.floor(10 + Math.random() * 11);
  const phoneNumbers = Array.from({ length: count }).map((_, i) => {
    const number = randomNANPNumber();
    const name = number;
    // 20% chance to be unconfigured
    const unconfigured = Math.random() < 0.2;
    let routeTo: { type: string; extension: string; name: string } | null = null;
    if (!unconfigured && allExtensions.length > 0) {
      // Pick a random extension
      const ext = allExtensions[Math.floor(Math.random() * allExtensions.length)];
      routeTo = ext;
      // If it's a dial plan, add this number to its assignedPhoneNumbers (if present)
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
      callerId: Math.random() < 0.5 ? "-" : ["Honest Don's", "CCO", "Rene B", "Main Office"][Math.floor(Math.random() * 4)],
      type: "2-way",
      routeTo, // null if unconfigured
    };
  });

  return phoneNumbers;
}