/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'lubriq-teal': '#004A5B',
      },
      borderRadius: {
        '2xl': '1rem'
      }
    },
  },
  plugins: [],
}
