/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nexus: {
          dark: '#030712', // Very dark anthracite/black
          card: '#0f172a', // Dark slate for cards
          primary: '#8b5cf6', // Electric Violet
          secondary: '#06b6d4', // Neon Cyan
          accent: '#d946ef', // Magenta pop (optional)
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
