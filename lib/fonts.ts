import { Playfair_Display, Lato } from 'next/font/google';

/**
 * SERIF FONT: Dr. Maya Reynolds Design (Coastal Grounded Theme)
 * Choice: Playfair Display
 * Vibe: Editorial, trustworthy, and established.
 * Used for: Headings (H1-H3), Pull Quotes, and Logo.
 * * Technical Note: Playfair Display is a variable font, so it covers 
 * all weights automatically, perfect for the responsive headers.
 */
export const fontSerif = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif', // Maps to Tailwind's font-serif
  display: 'swap',
});

/**
 * SANS FONT: Dr. Maya Reynolds Design (Coastal Grounded Theme)
 * Choice: Lato
 * Vibe: Clean, humanistic, and highly legible.
 * Used for: Body text, UI elements, Navigation, Buttons.
 * * Technical Note: We load 300 (Light) for airy subtext, 400 (Regular) 
 * for body, and 700 (Bold) for buttons and nav links.
 */
export const fontSans = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'], 
  style: ['normal', 'italic'],
  variable: '--font-sans', // Maps to Tailwind's font-sans
  display: 'swap',
});