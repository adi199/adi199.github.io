import forms from '@tailwindcss/forms'
import containerQueries from '@tailwindcss/container-queries'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#8B5CF6",
        "secondary": "#EC4899",
        "accent": "#3B82F6",
        "background-dark": "#050507",
        "surface-dark": "#0F0E14",
        "surface-light": "#1A1921",
        "border-dark": "#27272A",
        "text-secondary": "#9CA3AF"
      },
      fontFamily: {
        "display": ["Space Grotesk", "sans-serif"]
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'vibrant-gradient': 'linear-gradient(135deg, #8B5CF6 0%, #3B82F6 50%, #EC4899 100%)'
      }
    },
  },
  plugins: [
    forms,
    containerQueries,
  ],
}

