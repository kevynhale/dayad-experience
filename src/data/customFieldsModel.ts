import { Faker } from "@faker-js/faker";

export type CustomFieldType = 'Text' | 'Date' | 'Yes/No' | 'Link';

export type CustomField = {
  id: string;
  name: string;
  type: CustomFieldType;
  dateCreated: Date;
};

export function generateCustomFields(faker: Faker): CustomField[] {
  const count = faker.number.int({ min: 3, max: 10 });
  const types: CustomFieldType[] = ['Text', 'Date', 'Yes/No', 'Link'];
  
  const fields: CustomField[] = [];
  const fieldNames = new Set<string>();

  // Add some industry-specific fields for realism
  const industryFields = [
    { name: 'Vehicle VIN', type: 'Text' },
    { name: 'Next Appointment', type: 'Date' },
    { name: 'Preferred Vehicle Format', type: 'Text' },
    { name: 'Vehicle Make', type: 'Text' },
  ];

  for (const field of industryFields) {
    if (fields.length < count && !fieldNames.has(field.name)) {
      fields.push({
        id: faker.string.uuid(),
        name: field.name,
        type: field.type as CustomFieldType,
        dateCreated: faker.date.past({ years: 1 }),
      });
      fieldNames.add(field.name);
    }
  }

  while (fields.length < count) {
    const name = faker.lorem.words({ min: 2, max: 4 }).split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    if (!fieldNames.has(name)) {
      fields.push({
        id: faker.string.uuid(),
        name: name,
        type: faker.helpers.arrayElement(types),
        dateCreated: faker.date.past({ years: 1 }),
      });
      fieldNames.add(name);
    }
  }
  return fields;
}