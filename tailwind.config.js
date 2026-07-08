/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#121212',
        surface: '#1c1c1e',
        primary: '#175E26',
        border: '#2c2c2e',
      }
    },
  },
  plugins: [],
}
