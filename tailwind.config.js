/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./app/components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          indigo: "#4338ca"
        }
      },
      boxShadow: {
        card: "0 20px 40px -10px rgba(0,0,0,0.2)"
      }
    }
  },
  plugins: []
};
