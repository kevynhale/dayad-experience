import { Faker } from "@faker-js/faker";

export type ChatAssistant = {
  id: string;
  name: string;
  config: any;
};

export function generateChatAssistants(faker: Faker, industry: string): ChatAssistant[] {
  const count = faker.number.int({ min: 3, max: 5 });

  const nameTemplates: Record<string, string[]> = {
    Tech: ["Support Bot", "Onboarding Assistant", "API Helper", "DevOps Bot"],
    Healthcare: ["Patient Intake Bot", "Appointment Scheduler", "Billing Questions", "Prescription Refill Assistant"],
    Finance: ["Loan Application Bot", "Account Support", "Fraud Detection Bot", "Investment Helper"],
    Retail: ["Order Status Bot", "Return Assistant", "Product Finder", "Sales Support Bot"],
    Automotive: ["Service Booker", "Sales Inquiry Bot", "Car Finder", "Financing Assistant"],
    Dentistry: ["Appointment Reminders", "New Patient Bot", "Insurance Questions"],
    Default: ["General Assistant", "Support Flow", "Welcome Bot", "FAQ Assistant", "Help Bot"],
  };

  const templates = nameTemplates[industry] || nameTemplates.Default;
  const usedNames = new Set<string>();
  const assistants: ChatAssistant[] = [];

  while (assistants.length < count) {
    const name = faker.helpers.arrayElement(templates);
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