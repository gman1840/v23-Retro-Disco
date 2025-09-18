/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        cream: "#f8e9d5",
        ink: "#1f2937",
        coral: "#f27e4c",
        sun: "#ffb449"
      },
      boxShadow: {
        soft: "0 8px 24px rgba(0,0,0,.08)"
      }
    },
  },
  plugins: [],
}
