import { DemoData } from "./generateDemoData";

export function generateAccountPhoneNumbers(data: DemoData) {
  // Just return the phoneNumbers array from the account's demo data
  return data.phoneNumbers || [];
}