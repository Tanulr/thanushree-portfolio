import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ["DM Mono", "monospace"],
        sans: ["DM Sans", "sans-serif"],
        display: ["Syne", "sans-serif"],
      },
      colors: {
        green: {
          DEFAULT: "#639922",
          light: "#EAF3DE",
          mid: "#97C459",
          dark: "#3B6D11",
        },
        bg: {
          DEFAULT: "#0a0f07",
          2: "#111a0a",
          3: "#161f0e",
        },
        surface: {
          DEFAULT: "#1a2410",
          2: "#1f2c12",
        },
      },
    },
  },
  plugins: [],
};

export default config;
