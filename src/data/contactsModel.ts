import { faker } from "@faker-js/faker";

export type Contact = {
  id: string;
  name: string;
  type: 'Shared' | 'Company';
  phone: string;
  email: string;
  avatar: string;
};

export const CONTACTS_MODEL: Contact[] = Array.from({ length: 45 }).map((_, i) => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const name = `${firstName} ${lastName}`;
    return {
        id: faker.string.uuid(),
        name,
        type: faker.helpers.arrayElement(['Shared', 'Company']),
        phone: faker.phone.number(),
        email: faker.internet.email({ firstName, lastName }).toLowerCase(),
        avatar: faker.image.avatar(),
    };
});