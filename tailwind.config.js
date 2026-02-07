/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // THEME: "Coastal Grounded" (Dr. Maya Reynolds)
        sand: {
          DEFAULT: '#F5F2EA',    // Main Background (Warm, grounding)
          dark: '#E8E4D8',       // Slightly darker for separation
        },
        charcoal: {
          DEFAULT: '#2F3E46',    // Main Text (Soft Black/Green undertone)
          light: '#526760',      // Muted text
        },
        sage: {
          DEFAULT: '#5F7D76',    // Primary Accent (Buttons/Links) - Healing/Calm
          hover: '#4A635D',      // Button Hover
        },
        white: '#FFFFFF',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'serif'], // Professional, trustworthy
        sans: ['var(--font-lato)', 'sans-serif'], // Clean, legible
      },
      borderRadius: {
        'arch': '200px 200px 0 0', 
      },
      transitionTimingFunction: {
        'sqs': 'cubic-bezier(0.19, 1, 0.22, 1)',
      }
    },
  },
  plugins: [],
};