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
      },
    },
  },
  plugins: [],
};

export default config;
