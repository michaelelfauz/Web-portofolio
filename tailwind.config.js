/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  darkMode: 'class', // aktifkan dark mode dengan class (opsional)
  theme: {
    extend: {
      colors: {
        primary: '#0d1b2a',      // kamu bisa pilih versi mana yang mau dipakai
        secondary: '#1e293b',    // kalau mau pakai
        accent: '#e2e8f0',
      },
    },
  },
  plugins: [],
};