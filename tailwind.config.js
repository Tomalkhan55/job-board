/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          purple: "#7C3AED",
          purpleLight: "#A78BFA",
          cyan: "#06B6D4",
        },
        dark: {
          bg: "#0A0A0F",
          card: "#12121A",
          border: "#1E1E2E",
          hover: "#1A1A28",
        },
        light: {
          bg: "#F4F3FF",
          card: "#FFFFFF",
          border: "#E5E7EB",
          hover: "#F9F8FF",
        },
      },
      fontFamily: {
        display: ["'DM Sans'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
