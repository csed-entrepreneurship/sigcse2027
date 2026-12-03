/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      // Plain neutrals. One theme, no accent color.
      colors: {
        page: '#ffffff',
        surface: '#f5f5f5',
        hairline: '#e5e5e5',
        border: '#d4d4d4',
        tertiary: '#737373',
        secondary: '#525252',
        primary: '#0a0a0a',
      },
      // The visitor's system font: SF Pro on Apple devices, Segoe UI on Windows.
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
      },
      maxWidth: {
        container: '1120px',
      },
    },
  },
  plugins: [],
};
