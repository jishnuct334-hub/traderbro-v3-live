/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: '#0A192F',
        'navy-light': '#112240',
        electric: '#00B4D8',
        emerald: '#10B981',
      }
    },
  },
  plugins: [],
}
