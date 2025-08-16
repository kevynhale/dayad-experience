import { Faker } from "@faker-js/faker";

export type ChatAssistant = {
  id: string;
  name: string;
  config: any;
};

const assistantNameTemplates: Record<string, string[]> = {
  Tech: ["Tech Support Bot", "API Helper", "Onboarding Assistant", "Troubleshooting Bot", "Feature Guide"],
  Healthcare: ["Appointment Scheduler", "Patient Intake Bot", "Prescription Refill Assistant", "Billing Questions Bot", "Clinic Navigator"],
  Finance: ["Loan Application Bot", "Account Support Assistant", "Fraud Alert Bot", "Investment Helper", "Mortgage Qualifier"],
  Retail: ["Order Status Bot", "Return Assistant", "Product Finder", "Style Advisor", "Store Locator"],
  Manufacturing: ["Supply Chain Bot", "Order Tracking Assistant", "Safety Compliance Bot", "Maintenance Scheduler"],
  Automotive: ["Service Booking Bot", "Sales Inquiry Assistant", "Trade-in Estimator", "Car Finder Bot", "Financing Q&A"],
  Dentistry: ["Appointment Bot", "New Patient Form Assistant", "Insurance Helper", "Post-Op Care Bot", "Cosmetic Dentistry Info"],
  Default: ["Support Assistant", "FAQ Bot", "Help Center Bot", "General Inquiries", "Welcome Bot", "Practice Assistant", "Simple Flow"]
};

export function generateChatAssistants(faker: Faker, industry: string): ChatAssistant[] {
  const count = faker.number.int({ min: 3, max: 5 });
  const namePool = assistantNameTemplates[industry] || assistantNameTemplates.Default;
  
  const usedNames = new Set<string>();
  const assistants: ChatAssistant[] = [];

  while (assistants.length < count) {
    let name = faker.helpers.arrayElement(namePool);
    
    // Add some variety to make names more realistic and unique
    const nameStyle = faker.number.int({ min: 0, max: 2 });
    if (nameStyle === 0) {
      name = `${faker.person.firstName()}'s ${name}`;
    } else if (nameStyle === 1 && assistants.length > 0) {
      // Only add [Copy] if there's something to copy
      const baseName = faker.helpers.arrayElement(assistants).name.replace(/ \[Copy\]$/, '');
      name = `${baseName} [Copy]`;
    }
    // The third style is to just use the template name.

    if (!usedNames.has(name)) {
      usedNames.add(name);
      assistants.push({
        id: faker.string.uuid(),
        name: name,
        config: {},
      });
    }
  }

  return assistants;
}