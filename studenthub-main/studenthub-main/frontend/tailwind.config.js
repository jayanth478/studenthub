/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#09090b',
        darkCard: '#121215',
        darkSidebar: '#0c0c0e',
        darkBorder: '#1f1f23',
        textMuted: '#a1a1aa',
        accentBlue: '#3b82f6',
        accentOrange: '#f97316',
        accentGreen: '#10b981',
        accentRed: '#ef4444',
        accentPurple: '#8b5cf6',
        accentGold: '#eab308'
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
