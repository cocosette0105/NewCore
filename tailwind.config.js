/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'nc-violet': '#3B0A5A',
        'nc-blue': '#1746A2',
        'nc-sky': '#5F9DF7',
        'nc-orange': '#FF731D',
        'nc-yellow': '#FFE178',
      },
      fontFamily: {
        heading: ['Montserrat', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
