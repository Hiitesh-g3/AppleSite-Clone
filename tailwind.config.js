/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    // No need for extend.colors here anymore for v4
    extend: {},
  },
  plugins: [],
};