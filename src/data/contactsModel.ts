import { Presence } from "@/data/initialModel";

export type Contact = {
  id: string;
  name: string;
  type: 'Shared' | 'Company' | 'Private';
  phone: string;
  email: string;
  avatar: string;
  customFields?: Record<string, string>;
  favorite?: boolean;
  presence?: Presence;
};