import { faker } from "@faker-js/faker";
import { UserType } from "./initialModel";

export type Message = {
  id: string;
  text: string;
  timestamp: Date;
  sender: 'contact' | 'user' | 'system';
  userName?: string;
  userAvatar?: string;
  type: 'incoming' | 'outgoing' | 'internal_note' | 'automated' | 'system_close';
  attachment?: {
    type: 'image';
    url: string;
    fileName: string;
    size: number;
  };
};

export type ConversationListItem = {
  id: string;
  name: string;
  number: string;
  contactName: string;
  lastMessage?: string;
  lastTime?: string;
  date: Date;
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
  messages: Message[];
  status: 'open' | 'closed';
  closedBy?: string;
  closedAt?: Date;
  closedByUser?: { name: string; avatar: string };
  closeReason?: string;
  closeSummary?: string;
};

const TOPICS: Record<string, { questions: string[], answers: string[] }> = {
  // ...unchanged...
};

function generateMessageThread(inboxName: string, team: UserType[], currentUser: UserType): Message[] {
  // ...unchanged...
}

export function generateConversations(
  currentUser: UserType | null,
  allInboxes: any[]
): ConversationListItem[] {
  if (!currentUser) return [];

  // Ensure allInboxes is always an array
  const safeInboxes = Array.isArray(allInboxes) ? allInboxes : [];

  const userInboxes = safeInboxes.filter(inbox => 
    Array.isArray(inbox.team) && inbox.team.some((member: any) => member.id === currentUser.id)
  );

  // If no inboxes, return empty array
  if (!userInboxes || userInboxes.length === 0) return [];

  const conversations: ConversationListItem[] = [];
  const count = faker.number.int({ min: 25, max: 50 });

  for (let i = 0; i < count; i++) {
    const inbox = faker.helpers.arrayElement(userInboxes);
    // Strict guard: skip if inbox or inbox.team is not a real array
    if (!inbox || !Array.isArray(inbox.team)) continue;

    const channel = faker.helpers.arrayElement(["sms", "webchat", "email", "facebook", "whatsapp"]);

    // Defensive: only access .length if inbox.team is an array
    let assignedUser: any = undefined;
    if (Array.isArray(inbox.team) && inbox.team.length > 0 && faker.datatype.boolean(0.7)) {
      assignedUser = faker.helpers.arrayElement(inbox.team);
    }

    const messages = generateMessageThread(inbox.name, inbox.team, currentUser);
    const lastMessage = messages[messages.length - 1];
    const date = lastMessage.timestamp;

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
      group = "Last month";
    }

    const hasContact = faker.datatype.boolean(0.9);
    let contactName: string;
    let number: string;
    if (hasContact) {
        contactName = faker.person.fullName();
        number = faker.phone.number("+1##########");
    } else {
        if (channel === 'email' || channel === 'facebook') {
            contactName = faker.internet.email();
            number = contactName;
        } else {
            contactName = faker.phone.number("+1##########");
            number = contactName;
        }
    }
    
    const attachment = lastMessage.attachment ? 'image' : undefined;
    const lastMessageText = lastMessage.attachment ? (lastMessage.text ? `📷 ${lastMessage.text}` : '📷 Image') : lastMessage.text;
    const lastMessageFrom = lastMessage.sender === 'contact' ? 'contact' : (lastMessage.userName === currentUser.name ? 'user' : 'team');

    let unread = faker.datatype.boolean(0.3);
    if (assignedUser && (assignedUser as any).id !== currentUser.id) {
      unread = false;
    }

    conversations.push({
      id: faker.string.uuid(),
      name: contactName,
      number: number,
      contactName: contactName,
      lastMessage: lastMessageText,
      lastTime: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: date,
      unread,
      group,
      channel,
      assignedUser: assignedUser
        ? {
            avatar: assignedUser.avatar,
            name: assignedUser.name,
            id: assignedUser.id,
          }
        : undefined,
      inboxId: inbox.id,
      lastMessageFrom,
      lastMessageUser:
        lastMessageFrom === 'user'
          ? (lastMessage.userName === currentUser.name ? 'You' : lastMessage.userName)
          : (lastMessageFrom === 'team' ? lastMessage.userName : undefined),
      attachment,
      messages,
      status: 'open',
    });
  }

  // Randomly close 5-10 conversations
  const closedCount = faker.number.int({ min: 5, max: 10 });
  const shuffledIndices = faker.helpers.shuffle([...Array(conversations.length).keys()]);
  const indicesToClose = shuffledIndices.slice(0, closedCount);

  conversations.forEach((conv, index) => {
      if (indicesToClose.includes(index)) {
          conv.status = 'closed';
          conv.unread = false;
          
          // Add closed info
          const inbox = safeInboxes.find((i: any) => i.id === conv.inboxId);
          const team = inbox && Array.isArray(inbox.team) ? inbox.team : [currentUser];
          const closedByUser = faker.helpers.arrayElement(team) as { name: string; avatar: string };
          conv.closedBy = closedByUser.name;
          conv.closedByUser = { name: closedByUser.name, avatar: closedByUser.avatar };
          
          const lastMessageTimestamp = conv.messages[conv.messages.length - 1].timestamp;
          const closedAtDate = new Date(lastMessageTimestamp.getTime() + faker.number.int({ min: 1, max: 10 }) * 60000);
          conv.closedAt = closedAtDate;
          conv.closeReason = faker.helpers.arrayElement(["Resolved", "No answer", "Spam"]);
          conv.closeSummary = faker.datatype.boolean() ? faker.lorem.sentence() : "";

          conv.messages.push({
              id: faker.string.uuid(),
              text: `Conversation closed by ${closedByUser.name}`,
              timestamp: closedAtDate,
              sender: 'system',
              userName: closedByUser.name,
              userAvatar: closedByUser.avatar,
              type: 'system_close',
          });
      } else {
          conv.status = 'open';
      }
  });

  return conversations;
}