import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPhoneNumber(phoneNumber: string): string {
  if (!phoneNumber) return "";
  // First, remove any extension part (e.g., "x1234")
  const mainNumber = phoneNumber.split(/x|ext/i)[0].trim();

  // Remove all non-digit characters from the main number part
  const cleaned = mainNumber.replace(/\D/g, "");

  // Handle North American numbers (10 or 11 digits)
  if (cleaned.length === 10) {
    const areaCode = cleaned.substring(0, 3);
    const centralOfficeCode = cleaned.substring(3, 6);
    const lineNumber = cleaned.substring(6);
    // Format: (518) 910-1479
    return `(${areaCode}) ${centralOfficeCode}-${lineNumber}`;
  } else if (cleaned.length === 11 && cleaned.startsWith("1")) {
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

  // For other formats, just return the main number part without extension
  return mainNumber;
}

export function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}