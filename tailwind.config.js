/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0052D9',
        'primary-light': '#E8F4FF',
        success: '#00A870',
        warning: '#ED7B2F',
        danger: '#E34D59',
        gray: {
          50: '#F5F5F5',
          100: '#F0F0F0',
          200: '#E4E4E4',
          300: '#D9D9D9',
          400: '#BBBBBB',
          500: '#999999',
          600: '#666666',
          700: '#444444',
          800: '#333333',
          900: '#1A1A1A',
        }
      }
    },
  },
  plugins: [],
}
