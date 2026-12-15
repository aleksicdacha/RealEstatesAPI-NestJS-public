/**
 * Color Configuration
 * 
 * Change the main colors for the entire application here.
 * All colors are used through Tailwind classes (brand-50, brand-600, etc.)
 * 
 * To change a color:
 * 1. Update the HEX values below
 * 2. Restart the dev server (npm run dev:user)
 * 
 * Palette generator: https://uicolors.app/create
 */

// MAIN BRAND COLOR (currently orange)
export const brandColors = {
  50: '#fff7ed',   // Lightest shade (backgrounds, hover states)
  100: '#ffedd5',  // Very light
  200: '#fed7aa',  // Light
  300: '#fdba74',  // Medium light
  400: '#fb923c',  // Medium light
  500: '#f97316',  // Medium (base)
  600: '#ea580c',  // Main color for buttons and icons (PRIMARY)
  700: '#c2410c',  // Darker (button hover states)
  800: '#9a3412',  // Dark
  900: '#7c2d12',  // Darkest
  950: '#431407',  // Extra dark
};

// ALTERNATIVE - Blue (commented out)
/*
export const brandColors = {
  50: '#eff6ff',
  100: '#dbeafe',
  200: '#bfdbfe',
  300: '#93c5fd',
  400: '#60a5fa',
  500: '#3b82f6',
  600: '#2563eb',  // PRIMARY
  700: '#1d4ed8',
  800: '#1e40af',
  900: '#1e3a8a',
  950: '#172554',
};
*/

// ALTERNATIVE - Green
/*
export const brandColors = {
  50: '#f0fdf4',
  100: '#dcfce7',
  200: '#bbf7d0',
  300: '#86efac',
  400: '#4ade80',
  500: '#22c55e',
  600: '#16a34a',  // PRIMARY
  700: '#15803d',
  800: '#166534',
  900: '#14532d',
  950: '#052e16',
};
*/

// ALTERNATIVE - Purple
/*
export const brandColors = {
  50: '#faf5ff',
  100: '#f3e8ff',
  200: '#e9d5ff',
  300: '#d8b4fe',
  400: '#c084fc',
  500: '#a855f7',
  600: '#9333ea',  // PRIMARY
  700: '#7e22ce',
  800: '#6b21a8',
  900: '#581c87',
  950: '#3b0764',
};
*/

// Export for Tailwind config
export default brandColors;
