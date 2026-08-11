import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--color-ink)",
        mist: "var(--color-mist)",
        porcelain: "var(--color-porcelain)",
        steel: "var(--color-steel)",
        signal: "var(--color-signal)",
        glow: "var(--color-glow)",
      },
    },
  },
  plugins: [],
};

export default config;
