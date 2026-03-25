/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#F97316",
          black: "#0F172A",
          blue: "#003366",
          lightBlue: "#003366",
          ash: "#E2E8F0",
          white: "#fff"
        },
      },
    },
  },
  plugins: [],
};
