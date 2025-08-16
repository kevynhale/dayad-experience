export const DETAILED_APP_CONTEXT = `
Here is a detailed breakdown of the primary data models used in the GoTo application suite. Use this information to provide more specific and contextually-aware feedback.

// --- Core User and Organization Models ---

// Represents an end-user in the system.
interface User {
  id: number;
  name: string;
  email: string;
  status: 'Active' | 'Inactive' | 'Invite sent' | 'No products';
  role: string; // e.g., "Super admin", "Admin", "Member", "Custom Role"
  userGroups: string[]; // Names of groups the user belongs to
  capabilities: string[]; // Licensed features like "Phone", "Meetings", "Contact Center"
  extension: string; // 4-digit phone extension
  avatar: string; // URL to avatar image
}

// Represents a group of users.
interface UserGroup {
  id: number;
  name: string;
  members: number[]; // Array of User IDs
  managers: number[]; // Array of User IDs who can manage the group
}

// Defines a set of permissions.
interface Role {
  name: string;
  system: boolean; // True for default roles like "Super admin"
  description: string;
  users: number; // Count of users with this role
}

// --- Phone System Models ---

// Represents a phone number owned by the account.
interface PhoneNumber {
  id: number;
  number: string; // e.g., "+1 555-123-4567"
  name: string; // A friendly name for the number
  callerId: string;
  type: '2-way' | 'inbound-only';
  // Describes where incoming calls to this number are routed.
  routeTo: {
    type: 'Direct extension' | 'Dial plan' | 'Ring group' | 'Call Queue' | 'Voicemail';
    extension: string;
    name: string;
  } | null; // null if unassigned
}

// A generic representation for a phone system extension.
interface Extension {
  extension: string; // 4-digit number
  name: string;
  type: 'Direct extension' | 'Dial plan' | 'Ring group' | 'Virtual fax' | 'Shared voicemail' | 'Conference bridge';
  omitFromDirectory: boolean;
}

// A visual, node-based call flow editor. This is a key concept.
// Users create complex call routing logic by connecting nodes.
interface DialPlan extends Extension {
  type: 'Dial plan';
  // Nodes could be: Play Sound, Menu, Schedule, Dial, Voicemail, etc.
}

// --- Inbox & Customer Engagement Models ---

// A shared inbox for a team to manage conversations.
interface Inbox {
  id: number;
  name: string; // e.g., "Support", "Sales"
  channels: Channel[]; // Communication channels linked to this inbox
  team: User[]; // Users who are members of this inbox team
}

// A communication channel (e.g., a specific phone number or Facebook page).
interface Channel {
  type: 'phone' | 'email' | 'webchat' | 'facebook' | 'whatsapp';
  number?: string; // The phone number for SMS/WhatsApp
  name?: string; // The name of the email inbox or social page
}

// A single conversation thread with a contact.
interface Conversation {
  id: string;
  contactName: string;
  number: string; // The contact's phone number or email
  status: 'open' | 'closed';
  channel: Channel['type'];
  assignedUser?: User; // The user this conversation is assigned to
  inboxId: number; // The ID of the Inbox it belongs to
  messages: Message[];
}

// A single message within a conversation.
interface Message {
  id: string;
  text: string;
  timestamp: Date;
  sender: 'contact' | 'user' | 'system';
  type: 'incoming' | 'outgoing' | 'internal_note' | 'system_close';
  userName?: string; // Name of the user who sent the message
  attachment?: { type: 'image' | 'file' };
}
`;