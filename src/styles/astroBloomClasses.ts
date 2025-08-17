import { astroBloomColors, astroBloomFonts, astroBloomRadii, astroBloomShadows } from "./astroBloomDesignSystem";

// Headings
export const heading1 = `${astroBloomFonts.heading} text-4xl font-bold text-[${astroBloomColors.primary}]`;
export const heading2 = `${astroBloomFonts.heading} text-2xl font-bold text-[${astroBloomColors.primary}]`;

// Body text
export const bodyText = `${astroBloomFonts.body} text-base font-normal text-[${astroBloomColors.dark}]`;

// Card
export const card = `bg-[${astroBloomColors.white}] ${astroBloomRadii.card} ${astroBloomShadows.card} p-6`;

// Buttons
export const primaryButton = `bg-[${astroBloomColors.primary}] text-white font-bold py-2 px-6 ${astroBloomRadii.button} hover:bg-[#24136B] ${astroBloomShadows.button}`;
export const secondaryButton = `bg-[${astroBloomColors.secondary}] text-[${astroBloomColors.dark}] font-bold py-2 px-6 ${astroBloomRadii.card} hover:bg-[#38C172] ${astroBloomShadows.button}`;
export const accentButton = `bg-[${astroBloomColors.accent}] text-[${astroBloomColors.dark}] font-bold py-2 px-6 ${astroBloomRadii.card} hover:bg-[#FFC048] ${astroBloomShadows.button}`;

// Alerts & Tags
export const successAlert = `bg-[${astroBloomColors.success}] text-white ${astroBloomRadii.card} px-4 py-2`;
export const warningAlert = `bg-[${astroBloomColors.warning}] text-white ${astroBloomRadii.card} px-4 py-2`;
export const errorAlert = `bg-[${astroBloomColors.error}] text-white ${astroBloomRadii.card} px-4 py-2`;

// Inputs
export const input = `border border-gray-300 ${astroBloomRadii.input} px-3 py-2 ${astroBloomFonts.body} focus:outline-none focus:ring-2 focus:ring-[${astroBloomColors.primary}]`;

// Hero image overlay
export const heroOverlay = `bg-gradient-to-br from-[${astroBloomColors.primary}] to-[${astroBloomColors.accent}] opacity-80`;

// Profile image
export const profileImage = `rounded-full`;

// Section spacing
export const sectionSpacing = `mb-5`;

// Container
export const container = `px-6 py-8`;

// Icon
export const iconPrimary = `h-6 w-6 text-[${astroBloomColors.primary}]`;
export const iconAccent = `h-6 w-6 text-[${astroBloomColors.secondary}]`;