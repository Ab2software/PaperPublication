/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          DEFAULT: '#162F7A',
          dark: '#0A101F',
          text: '#13285E',
        },
        brandOrange: {
          DEFAULT: '#FF8A2B',
          hover: '#F37512',
        },
      },
    },
  },
  plugins: [],
};
