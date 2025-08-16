import { Faker } from "@faker-js/faker";

export type ChatAssistant = {
  id: string;
  name: string;
  config: any;
};

export function generateChatAssistants(faker: Faker): ChatAssistant[] {
  const names = [
    "Clo's demo chat assistant",
    "Clo's demo chat assistant [Copy]",
    "Max's Chat Assistant",
    "Move Conversation",
    "option 1",
    "Practice Chat Assistant",
    "Ricardo Assistant",
    "Robert",
    "Simple flow",
    "Support branch",
    "survey branch",
    "Test",
    "Test Chat Bot",
  ];
  
  return names.map(name => ({
    id: faker.string.uuid(),
    name: name,
    config: {},
  }));
}