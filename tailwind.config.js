/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        emergency: "#FF3B30",
        dark: "#000000",
        card: "#1C1C1E",
      },
    },
  },
  plugins: [],
}
