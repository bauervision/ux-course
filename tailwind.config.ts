// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      borderRadius: { "2xl": "1rem" },
      boxShadow: {
        card: "0 8px 24px -8px rgba(0,0,0,0.18)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")], // remove if you skipped the npm install
};
export default config;
