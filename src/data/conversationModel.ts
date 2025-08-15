import { faker } from "@faker-js/faker";
import { UserType } from "./initialModel";

// Re-defining types here to avoid circular dependencies if imported from components
export type ConversationListItem = {
  id: string;
  name: string;
  number: string;
  contactName: string;
  lastMessage?: string;
  lastTime?: string;
  unread?: boolean;
  group?: string;
  meta?: string;
  isSelected?: boolean;
  channel?: "email" | "sms" | "whatsapp" | "facebook" | "webchat";
  assignedUser?: { avatar: string; name: string; id: number };
  inboxId: number;
  lastMessageFrom: 'contact' | 'user' | 'team';
  lastMessageUser?: string;
  attachment?: 'image' | 'file';
};

export function generateConversations(
  currentUser: UserType | null,
  allInboxes: any[]
): ConversationListItem[] {
  if (!currentUser) return [];

  const userInboxes = allInboxes.filter(inbox => 
    inbox.team.some((member: any) => member.id === currentUser.id)
  );

  if (userInboxes.length === 0) return [];

  const conversations: ConversationListItem[] = [];
  const count = faker.number.int({ min: 25, max: 50 });

  for (let i = 0; i < count; i++) {
    const inbox = faker.helpers.arrayElement(userInboxes);
    const channel = faker.helpers.arrayElement(["sms", "webchat", "email", "facebook", "whatsapp"]);
    
    const assignedUser = faker.datatype.boolean(0.7) && inbox.team.length > 0
      ? faker.helpers.arrayElement(inbox.team)
      : undefined;

    const date = faker.date.recent({ days: 30 });
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const messageDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    
    let group = "This month";
    if (messageDate.getTime() === today.getTime()) {
      group = "Today";
    } else if (today.getTime() - messageDate.getTime() < 24 * 60 * 60 * 1000) {
      group = "Yesterday";
    } else if (today.getTime() - messageDate.getTime() < 30 * 24 * 60 * 60 * 1000) {
      // within this month, but not today
    } else {
      group = "Last month"; // simplified for demo
    }

    const hasContact = faker.datatype.boolean(0.9);
    let contactName: string;
    let number: string;
    if (hasContact) {
        contactName = faker.person.fullName();
        number = faker.phone.number('+1 ###-###-####');
    } else {
        if (channel === 'email' || channel === 'facebook') {
            contactName = faker.internet.email();
            number = contactName;
        } else {
            contactName = faker.phone.number('+1 ###-###-####');
            number = contactName;
        }
    }
    
    const lastMessageFrom = faker.helpers.arrayElement(['contact', 'user', 'team']);
    const attachment = faker.datatype.boolean(0.1) ? 'image' : undefined;

    conversations.push({
      id: faker.string.uuid(),
      name: contactName,
      number: number,
      contactName: contactName,
      lastMessage: attachment ? undefined : faker.lorem.sentence({ min: 3, max: 10 }),
      lastTime: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      unread: faker.datatype.boolean(0.3),
      group,
      channel,
      assignedUser,
      inboxId: inbox.id,
      lastMessageFrom,
      lastMessageUser: lastMessageFrom === 'user' ? 'You' : (lastMessageFrom === 'team' ? faker.helpers.arrayElement(inbox.team.filter((tm: any) => tm.id !== currentUser.id))?.name : undefined),
      attachment,
    });
  }

  return conversations;
}