/**
 * Font Configuration
 * 
 * NOTE: The font is loaded directly through a CSS @import in globals.css
 * This file serves as the integration with the Next.js layout.
 *
 * To change the font:
 * 1. Change the @import URL in globals.css
 * 2. Change the font-family values in globals.css
 * 3. Optional: Change fontName below
 *
 * Current font: Quicksand
 */

// Font configuration object (CSS-based, not next/font)
// The font is loaded via @import in globals.css
export const mainFont = {
  // CSS variable name
  variable: '--font-main',
  // Class to apply to body (empty since CSS handles it)
  className: '',
  // Font name for reference
  fontName: 'Quicksand',
};

/*
 * ALTERNATIVE: If you want to use next/font/google
 * (may have issues with TypeScript):
 *
 * import { Quicksand } from 'next/font/google';
 *
 * export const mainFont = Quicksand({
 *   subsets: ['latin', 'latin-ext'],
 *   weight: ['300', '400', '500', '600', '700'],
 *   variable: '--font-main',
 *   display: 'swap',
 * });
 */
