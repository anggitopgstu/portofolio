import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#050814",
          900: "#0a0f24",
          800: "#111936",
          700: "#1b264f",
        },
        neon: {
          cyan: "#00f5d4",
          blue: "#3b82f6",
          purple: "#9b5de5",
          pink: "#f15bb5",
          yellow: "#fee440",
        },
      },
      fontFamily: {
        pixel: ["var(--font-press-start)", "monospace"],
        mono: ["var(--font-space-mono)", "monospace"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        pixel: "4px 4px 0px 0px #00f5d4",
        "pixel-purple": "4px 4px 0px 0px #9b5de5",
        "pixel-dark": "6px 6px 0px 0px #02040a",
      },
    },
  },
  plugins: [],
};
export default config;