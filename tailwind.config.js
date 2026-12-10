import { COLORS, ACCENT_GRADIENT } from "./src/lib/theme.js";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: COLORS,
      fontFamily: {
        display: ["Syne", "sans-serif"],
        sans: ["Manrope", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      backgroundImage: {
        "accent-gradient": ACCENT_GRADIENT,
      },
    },
  },
  plugins: [],
};
