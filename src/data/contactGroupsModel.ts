import { faker } from "@faker-js/faker";
import { UserType } from "./initialModel";
import { Contact, CONTACTS_MODEL } from "./contactsModel";

export type ContactGroup = {
  id: string;
  name: string;
  dateCreated: Date;
  createdBy: string;
  contacts: string[]; // Array of contact IDs
};

export function generateContactGroups(faker: Faker, users: UserType[]): ContactGroup[] {
  const groupCount = faker.number.int({ min: 5, max: 10 });
  const sharedContacts = CONTACTS_MODEL.filter(c => c.type === 'Shared');

  if (users.length === 0 || sharedContacts.length === 0) {
    return [];
  }

  const groups: ContactGroup[] = [];

  for (let i = 0; i < groupCount; i++) {
    const createdByUser = faker.helpers.arrayElement(users);
    const contactCount = faker.number.int({ min: 0, max: sharedContacts.length });
    const selectedContacts = faker.helpers.shuffle(sharedContacts).slice(0, contactCount);

    const group: ContactGroup = {
      id: faker.string.uuid(),
      name: `${faker.commerce.department()} ${faker.helpers.arrayElement(['Leads', 'VIPs', 'Clients', 'Partners'])}`,
      dateCreated: faker.date.past({ years: 1 }),
      createdBy: createdByUser.name,
      contacts: selectedContacts.map(c => c.id),
    };
    groups.push(group);
  }

  return groups;
}