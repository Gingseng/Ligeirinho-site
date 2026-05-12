/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#007BFF",
        dark: "#0B0B0B",
        card: "#151515",
        whatsapp: "#25D366",
      },
    },
  },
  plugins: [],
};