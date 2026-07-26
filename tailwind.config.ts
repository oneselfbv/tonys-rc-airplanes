import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", md: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        navy: {
          950: "#05264A",
          900: "#07315C",
          800: "#0A3A6B",
          700: "#0E4C86",
        },
        blue: { 100: "#EAF4FC" },
        brand: {
          orange: "#F15A24",
          orange700: "#D94812",
        },
        stock: { 600: "#168A3F", 100: "#EAF7EF" },
        amber: { 600: "#D97706", 100: "#FFF4DE" },
        purple: { 600: "#7656C9", 100: "#F1EDFC" },
        ink: { DEFAULT: "#102A43", soft: "#5B6B7E" },
        surface: { DEFAULT: "#FFFFFF", soft: "#F7F9FC" },
        line: "#DCE3EB",
        danger: "#C93737",
      },
      fontFamily: {
        head: ['"Barlow Semi Condensed"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "-apple-system", "sans-serif"],
      },
      borderRadius: { card: "12px", btn: "8px" },
      boxShadow: {
        card: "0 1px 2px rgba(16,42,67,.04), 0 2px 8px rgba(16,42,67,.06)",
        cardhover: "0 4px 16px rgba(16,42,67,.12)",
      },
      maxWidth: { content: "1280px" },
    },
  },
  plugins: [],
};

export default config;
