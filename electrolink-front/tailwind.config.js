/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
     colors: {
      electro: {
        bg: '#0F172A',       // Slate Dark
        card: '#1E293B',     // Slate Card
        border: '#334155',   // Slate Border
        cyan: '#38BDF8',     // Sky Blue
        blue: '#3B82F6',     // Blue
      }
    },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}