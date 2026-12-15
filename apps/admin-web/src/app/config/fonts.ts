/**
 * Font Configuration - Admin Web Application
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
 * (requires a valid Next.js configuration):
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

// Alternative: Poppins (rounded, modern)
/*
import { Poppins } from 'next/font/google';

export const mainFont = Poppins({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-main',
  display: 'swap',
});
*/

// Alternative: Roboto (classic Google Material Design)
/*
import { Roboto } from 'next/font/google';

export const mainFont = Roboto({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '700', '900'],
  variable: '--font-main',
  display: 'swap',
});
*/

// Alternative: Montserrat (elegant, business-oriented)
/*
import { Montserrat } from 'next/font/google';

export const mainFont = Montserrat({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-main',
  display: 'swap',
});
*/

// Optional: Secondary font for headings or special elements
/*
import { Playfair_Display } from 'next/font/google';

export const headingFont = Playfair_Display({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
});
*/
