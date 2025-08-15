import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPhoneNumber(phoneNumber: string): string {
  // Remove all non-digit characters
  const cleaned = (phoneNumber || "").replace(/\D/g, "");

  // Check if it's a North American number (starts with 1, has 11 digits)
  if (cleaned.startsWith("1") && cleaned.length === 11) {
    const areaCode = cleaned.substring(1, 4);
    const centralOfficeCode = cleaned.substring(4, 7);
    const lineNumber = cleaned.substring(7);

    // Deterministically choose one of the two formats for variety in the demo
    const lastDigit = parseInt(lineNumber.slice(-1), 10);
    if (lastDigit % 2 === 0) {
      // Format: +1 450-912-8439
      return `+1 ${areaCode}-${centralOfficeCode}-${lineNumber}`;
    } else {
      // Format: (385) 300-8696
      return `(${areaCode}) ${centralOfficeCode}-${lineNumber}`;
    }
  }

  // For non-NANP numbers or if format is unexpected, return original string
  return phoneNumber;
}