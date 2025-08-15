import { faker } from "@faker-js/faker";
import { UserType } from "./initialModel";
import { generateConversationWithAI } from "@/utils/ai";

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
    size: number; // in KB
  };
};

// Re-defining types here to avoid circular dependencies if imported from components
export type ConversationListItem = {
  id: string;
  name: string;
  number: string;
  contactName: string;
  lastMessage?: string;
  lastTime?: string;
  date: Date; // Added for accurate sorting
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
  "Support": {
    questions: [
      "Hi, I'm having trouble logging in.",
      "My internet connection seems to be down. Can you help?",
      "I need to reset my password, but I'm not receiving the email.",
      "Is there an outage in my area?",
      "The app is crashing every time I open it.",
    ],
    answers: [
      "I can certainly help with that. Have you tried clearing your browser's cache?",
      "Let's check your connection. Could you please restart your router?",
      "I've just resent the password reset link. Please check your spam folder as well.",
      "I'm not seeing any reported outages. Let me run a diagnostic on your line.",
      "We're aware of an issue with the latest update. A fix is being deployed now.",
    ],
  },
  "Sales": {
    questions: [
      "Hello, I'm interested in your enterprise plan. Can I get more details?",
      "I'd like to schedule a demo for my team.",
      "What's the pricing for 50 users?",
      "Do you offer any discounts for non-profits?",
      "Can you tell me how you compare to Competitor X?",
    ],
    answers: [
      "Absolutely! The enterprise plan includes advanced security and dedicated support. What's your team size?",
      "Great! I can set up a demo for you. What time works best next week?",
      "For 50 users, the price is $25/user/month on our annual plan. I can send you a detailed quote.",
      "Yes, we do! We offer a 20% discount for registered non-profit organizations.",
      "We offer more integrations and 24/7 support, which is a key differentiator for our clients.",
    ],
  },
  "Billing": {
    questions: [
      "I have a question about a charge on my last invoice.",
      "My payment method was declined, how can I update it?",
      "I need a copy of my invoice from last month.",
      "Can I switch to annual billing?",
      "I'd like to cancel my subscription.",
    ],
    answers: [
      "I can clarify that charge for you. Can you please provide the invoice number?",
      "You can update your payment method in the billing section of your account settings.",
      "I've just emailed you a PDF copy of your last invoice.",
      "Of course! Switching to annual billing will also give you a 15% discount.",
      "I'm sorry to see you go. I can process that for you. May I ask for your reason for cancelling?",
    ],
  },
  "Default": {
    questions: ["Hello?", "Is anyone there?", "I have a question.", "Can you help me?"],
    answers: ["Hi there! How can I help you today?", "Yes, I'm here to assist. What's on your mind?", "Of course, ask away!", "I'll do my best. What do you need help with?"],
  }
};

async function generateMessageThread(inboxName: string, team: UserType[], currentUser: UserType): Promise<Message[]> {
  const topicKey = Object.keys(TOPICS).find(key => inboxName.toLowerCase().includes(key.toLowerCase())) || "Default";
  const topic = TOPICS[topicKey];
  
  const messages: Message[] = [];
  const messageCount = faker.number.int({ min: 3, max: 20 });
  let lastSender: 'contact' | 'user' = faker.helpers.arrayElement(['contact', 'user']);

  // Check for AI settings
  const aiSettingsString = sessionStorage.getItem('aiSettings');
  let aiSettings = null;
  if (aiSettingsString) {
    try {
      const parsed = JSON.parse(aiSettingsString);
      if (parsed.key && parsed.url && parsed.model) {
        aiSettings = { apiKey: parsed.key, apiUrl: parsed.url, modelName: parsed.model };
      }
    } catch (e) {
      console.error("Could not parse AI settings for conversation generation.");
    }
  }

  for (let i = 0; i < messageCount; i++) {
    const timestamp = faker.date.recent({ days: 30 - (messageCount - i) / 2 });
    const senderType = lastSender === 'contact' ? 'user' : 'contact';
    
    if (faker.datatype.boolean(0.1) && team.length > 0) { // 10% chance of an internal note
      const teamMember = faker.helpers.arrayElement(team);
      messages.push({
        id: faker.string.uuid(),
        text: faker.lorem.sentence(),
        timestamp,
        sender: 'system',
        userName: teamMember.name,
        userAvatar: teamMember.avatar,
        type: 'internal_note',
      });
      continue; // Don't change lastSender for notes
    }

    if (faker.datatype.boolean(0.15)) { // 15% chance of an image
      const imageUrl = faker.image.urlLoremFlickr({ category: 'technics', width: 400, height: 300 });
      const teamMember = faker.helpers.arrayElement(team.length > 0 ? team : [currentUser]);
      messages.push({
        id: faker.string.uuid(),
        text: faker.datatype.boolean(0.5) ? faker.lorem.words({ min: 1, max: 5 }) : '',
        timestamp,
        sender: senderType,
        type: senderType === 'contact' ? 'incoming' : 'outgoing',
        userName: senderType === 'user' ? teamMember.name : undefined,
        userAvatar: senderType === 'user' ? teamMember.avatar : undefined,
        attachment: {
          type: 'image',
          url: imageUrl,
          fileName: `${faker.system.commonFileName('jpg')}`,
          size: faker.number.int({ min: 50, max: 500 }),
        },
      });
      lastSender = senderType;
      continue; // Skip normal text message generation
    }

    let question = faker.helpers.arrayElement(topic.questions);
    let answer = faker.helpers.arrayElement(topic.answers);

    if (aiSettings && faker.datatype.boolean(0.5)) { // 50% chance to use AI if configured
      try {
        const aiResponse = await generateConversationWithAI(topicKey, aiSettings);
        if (aiResponse && typeof aiResponse.question === 'string' && typeof aiResponse.answer === 'string') {
          question = aiResponse.question;
          answer = aiResponse.answer;
        } else {
          console.warn("AI response was not in the expected format, falling back to default.");
        }
      } catch (e) {
        console.warn("AI conversation generation failed, falling back to default.", e);
      }
    }

    if (senderType === 'contact') {
      messages.push({
        id: faker.string.uuid(),
        text: question,
        timestamp,
        sender: 'contact',
        type: 'incoming',
      });
      lastSender = 'contact';
    } else { // sender is 'user'
      const teamMember = faker.helpers.arrayElement(team.length > 0 ? team : [currentUser]);
      messages.push({
        id: faker.string.uuid(),
        text: answer,
        timestamp,
        sender: 'user',
        userName: teamMember.name,
        userAvatar: teamMember.avatar,
        type: 'outgoing',
      });
      lastSender = 'user';
    }
  }
  messages.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
  return messages;
}

export async function generateConversations(
  currentUser: UserType | null,
  allInboxes: any[]
): Promise<ConversationListItem[]> {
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

    const messages = await generateMessageThread(inbox.name, inbox.team, currentUser);
    if (messages.length === 0) continue;
    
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
      group = "Last month"; // simplified for demo
    }

    const hasContact = faker.datatype.boolean(0.9);
    let contactName: string;
    let number: string;
    if (hasContact) {
        contactName = faker.person.fullName();
        number = faker.phone.number('+1##########');
    } else {
        if (channel === 'email' || channel === 'facebook') {
            contactName = faker.internet.email();
            number = contactName;
        } else {
            contactName = faker.phone.number('+1##########');
            number = contactName;
        }
    }
    
    const attachment = lastMessage.attachment ? 'image' : undefined;
    const lastMessageText = lastMessage.attachment ? (lastMessage.text ? `📷 ${lastMessage.text}` : '📷 Image') : lastMessage.text;
    const lastMessageFrom = lastMessage.sender === 'contact' ? 'contact' : (lastMessage.userName === currentUser.name ? 'user' : 'team');

    let unread = faker.datatype.boolean(0.3);
    if (assignedUser && assignedUser.id !== currentUser.id) {
      unread = false; // Conversations assigned to others are not unread for the current user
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
      assignedUser,
      inboxId: inbox.id,
      lastMessageFrom,
      lastMessageUser: lastMessageFrom === 'user' ? 'You' : (lastMessageFrom === 'team' ? lastMessage.userName : undefined),
      attachment,
      messages,
      status: 'open', // Default to open
    });
  }

  // Randomly close 5-10 conversations
  const closedCount = faker.number.int({ min: 5, max: 10 });
  const shuffledIndices = faker.helpers.shuffle([...Array(conversations.length).keys()]);
  const indicesToClose = shuffledIndices.slice(0, closedCount);

  conversations.forEach((conv, index) => {
      if (indicesToClose.includes(index)) {
          conv.status = 'closed';
          conv.unread = false; // Closed conversations are not unread
          
          // Add closed info
          const inbox = allInboxes.find(i => i.id === conv.inboxId);
          const team = inbox ? inbox.team : [currentUser];
          const closedByUser = faker.helpers.arrayElement(team);
          conv.closedBy = closedByUser.name;
          conv.closedByUser = { name: closedByUser.name, avatar: closedByUser.avatar };
          
          const lastMessageTimestamp = conv.messages[conv.messages.length - 1].timestamp;
          const closedAtDate = new Date(lastMessageTimestamp.getTime() + faker.number.int({ min: 1, max: 10 }) * 60000); // 1-10 mins after last message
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