/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6C63FF",
        secondary: "#8B5CF6",
        dark: "#020617",
        card: "#0F172A",
      },

      boxShadow: {
        glow: "0 0 40px rgba(108,99,255,0.35)",
      },

      backgroundImage: {
        gradient:
          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      },
    },
  },
  plugins: [],
}