import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      // AstroBloom Workspace Branding
      colors: {
        // AstroBloom Brand Colors
        'astro-primary': '#4328E9',
        'astro-secondary': '#34D399',
        'astro-accent': '#FFBA08',
        'astro-neutral': '#F6F9FF',
        'astro-dark': '#151A2B',
        // Alerts
        'astro-success': '#34D399',
        'astro-warning': '#FFBA08',
        'astro-error': '#E9446A',
      },
      fontFamily: {
        // AstroBloom Fonts
        montserrat: ['Montserrat', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        playfair: ['Playfair Display', 'serif'],
      },
      borderRadius: {
        xl: "1rem", // For cards & inputs
        full: "9999px", // For buttons
        lg: "0.5rem", // For images
      },
      boxShadow: {
        'astro-card': '0 8px 32px 0 rgba(67,40,233,0.10), 0 1.5px 4px 0 rgba(60,60,60,0.08)', // Cards
        'astro-btn': '0 1px 2px 0 rgba(67,40,233,0.10)', // Buttons
        'astro-navbar': '0 2px 8px 0 rgba(67,40,233,0.08)', // Navbar
      },
      backgroundImage: {
        'astro-hero': 'linear-gradient(135deg, #4328E9 0%, #FFBA08 100%)',
        'astro-gradient-overlay': 'linear-gradient(to bottom right, #4328E9, #FFBA08)',
      },
      spacing: {
        'astro-base': '1rem', // 4
        'astro-container-x': '1.5rem', // px-6
        'astro-container-y': '2rem', // py-8
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;