/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'terra-green': '#2d5016',
        'terra-lime': '#b2e63b',
        'terra-light': '#f5f5f5',
      }
    },
  },
  plugins: [],
}