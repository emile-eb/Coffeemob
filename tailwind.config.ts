import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "mob-black": "#0A0A0A",
        "mob-red": "#D91F26",
        "paper-white": "#F5F2EC",
        "warm-concrete": "#E6E1D8",
        "soft-charcoal": "#262320",
        "steel-gray": "#8C857C",
        paper: "#F5F2EC",
        cream: "#E6E1D8",
        espresso: "#0A0A0A",
        charcoal: "#262320",
        walnut: "#7B6F60",
        crema: "#A79F95",
        teal: "#D91F26",
        "night-blue": "#0A0A0A",
        "border-warm": "rgba(10,10,10,0.12)"
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        display: ["var(--font-display)"]
      },
      boxShadow: {
        editorial: "0 14px 32px rgba(10, 10, 10, 0.1)"
      },
      maxWidth: {
        "reading": "45rem"
      },
      letterSpacing: {
        eyebrow: "0.16em"
      }
    }
  },
  plugins: []
};

export default config;
