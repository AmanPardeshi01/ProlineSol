import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#123C68",
          dark: "#0A2744",
          light: "#1B5391",
        },
        leaf: {
          DEFAULT: "#64AA35",
          dark: "#4F8A28",
          light: "#E9F4E0",
        },
        steel: {
          DEFAULT: "#555D66",
          light: "#8A929B",
        },
        sky: "#E8F0F9",
        mist: "#F8F9FA",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        float: "0 18px 50px -14px rgba(10,39,68,0.38)",
        soft: "0 14px 36px -14px rgba(18,60,104,0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
