/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          500: '#6366f1',
          DEFAULT: '#4f46e5', // indigo-600
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
        },
        accent: {
          300: '#67e8f9',
          DEFAULT: '#22d3ee', // cyan-400
          400: '#22d3ee',
          500: '#06b6d4',
        },
        danger: {
          400: '#f87171',
          DEFAULT: '#ef4444', // red-500
          500: '#ef4444',
          600: '#dc2626',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
