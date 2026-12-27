/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0A0A0A',
        inkLight: '#D7E2EA',
        panelLight: '#FFFFFF',
        inkDark: '#0C0C0C',
        muted: '#666666',
        divider: '#E0E0E0',
      },
      fontFamily: {
        kanit: ['"Kanit"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
