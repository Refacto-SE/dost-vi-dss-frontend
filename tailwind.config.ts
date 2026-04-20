import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0033A0",
          foreground: "#FFFFFF",
        },
        accent: {
          DEFAULT: "#FCD116",
          foreground: "#000000",
        },
        background: {
          DEFAULT: "#EDF4F7",
          paper: "#FFFFFF",
        },
        border: {
          DEFAULT: "#D8E1E6",
        },
        destructive: {
          DEFAULT: "#CE1126",
          foreground: "#FFFFFF",
        },
        brand: {
          tintBlue: "#5793f0",
          tintRed: "#f40404",
        },
        sector: {
          food: "#f97316",
          furniture: "#8b5cf6",
          gifts: "#ec4899",
          agriculture: "#10b981",
          metals: "#64748b",
          ict: "#0033A0",
          health: "#CE1126",
          halal: "#FCD116",
          other: "#06b6d4",
        },
        cta: {
          hover: "#383838",
          hoverDark: "#cccccc",
          hoverAltDark: "#1a1a1a",
        },
      },
    },
  },
  plugins: [],
};

export default config;
