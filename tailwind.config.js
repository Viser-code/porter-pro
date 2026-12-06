/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Onest', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Arial', 'sans-serif'],
      },
      colors: {
        navy: { DEFAULT: '#0b1f4a', 800: '#12296a', 700: '#1b3a85' },
        brand: { DEFAULT: '#0a63e8', dark: '#0850c0', light: '#eaf2ff' },
        surface: '#f4f7fb',
      },
    },
  },
  plugins: [],
}
