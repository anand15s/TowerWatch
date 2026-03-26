/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1a2332',
        secondary: '#162029',
        accent: '#00bcd4',
        dark: '#0f172a',
        light: '#e2e8f0',
      },
    },
  },
  plugins: [],
}
