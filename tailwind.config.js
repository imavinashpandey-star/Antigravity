/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3730A3', // Deep indigo
          light: '#4F46E5',
          dark: '#312E81',
        },
        accent: {
          DEFAULT: '#7C3AED', // Soft violet
          light: '#8B5CF6',
          dark: '#5B21B6',
        },
        success: '#10B981', // Mint green
        background: '#F8F7FF', // Warm off-white
        darkbg: '#0F172A', // For dark mode
        darkcard: '#1E293B',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
