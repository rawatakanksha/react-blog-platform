/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode:"class",
  theme: {
    extend: {
      colors: {
        lightPaper: "#FFFFFF", // Custom colors for the light theme
        darkPaper: "#222222", // Custom colors for the dark theme
        lightText: "#222222", // Light theme text color
        darkText: "#e2f7fe",  // Dark theme text color
        lightBorder:"222222"
      },

    },
  },
  plugins: [],
}

