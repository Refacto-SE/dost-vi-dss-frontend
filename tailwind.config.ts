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
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        background: {
          DEFAULT: "var(--background)",
          paper: "var(--card)",
        },
        border: {
          DEFAULT: "var(--border)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--primary-foreground)",
        },
        brand: {
          tintBlue: "#5793f0",
          tintRed: "#f40404",
        },
        sector: {
          food: "var(--sector-food)",
          furniture: "var(--sector-furniture)",
          gifts: "var(--sector-gifts)",
          agriculture: "var(--sector-agriculture)",
          metals: "var(--sector-metals)",
          ict: "var(--sector-ict)",
          health: "var(--sector-health)",
          halal: "var(--sector-halal)",
          other: "var(--sector-other)",
        },
        cta: {
          hover: "var(--cta-hover)",
          hoverDark: "var(--cta-hover-dark)",
          hoverAltDark: "var(--cta-hover-alt-dark)",
        },
      },
    },
  },
  plugins: [],
};

export default config;
