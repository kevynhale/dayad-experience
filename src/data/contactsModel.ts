import { faker } from "@faker-js/faker";

export type Contact = {
  id: string;
  name: string;
  type: 'Shared' | 'Company';
  phone: string;
  email: string;
  avatar: string;
};

const generateContacts = (count: number, type: 'Shared' | 'Company'): Contact[] => {
    return Array.from({ length: count }).map((_, i) => {
        const firstName = faker.person.firstName();
        const lastName = faker.person.lastName();
        const name = `${firstName} ${lastName}`;
        return {
            id: faker.string.uuid(),
            name,
            type,
            phone: faker.phone.number().split('x')[0].trim(), // Ensure no extension
            email: faker.internet.email({ firstName, lastName }).toLowerCase(),
            avatar: faker.image.avatar(),
        };
    });
}

const sharedContactsCount = faker.number.int({ min: 20, max: 30 });
const companyContactsCount = faker.number.int({ min: 20, max: 30 });

export const CONTACTS_MODEL: Contact[] = [
    ...generateContacts(sharedContactsCount, 'Shared'),
    ...generateContacts(companyContactsCount, 'Company')
];