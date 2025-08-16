export type Contact = {
  id: string;
  name: string;
  type: 'Shared' | 'Company';
  phone: string;
  email: string;
  avatar: string;
  customFields?: Record<string, string>;
};