/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Arial', 'sans-serif'],
      },
      colors: {
        ink: { 950: '#0b0d12', 900: '#12151c', 800: '#1a1e28', 700: '#252a37' },
        brand: { DEFAULT: '#ff6a1a', soft: '#ff8a4c', glow: '#ffb020' },
      },
    },
  },
  plugins: [],
}
