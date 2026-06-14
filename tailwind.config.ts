import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#00D9FF",
          secondary: "#007BFF",
          accent: "#00FFB3",
          bg: "#050816",
          card: "#0B1120",
          "text-main": "#FFFFFF",
          "text-muted": "#94A3B8",
          border: "#1E2D4A",
        },
      },
      fontFamily: {
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "sans-serif"],
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #007BFF, #00D9FF)",
        "gradient-accent": "linear-gradient(135deg, #00D9FF, #00FFB3)",
        "gradient-dark":
          "linear-gradient(180deg, #050816 0%, #0B1120 50%, #050816 100%)",
        "grid-pattern":
          "linear-gradient(rgba(0,217,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,255,0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "60px 60px",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
        "scan-line": "scan 3s linear infinite",
        "counter-up": "counterUp 2s ease-out forwards",
        glow: "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        scan: {
          "0%": { top: "0%" },
          "100%": { top: "100%" },
        },
        glow: {
          from: { boxShadow: "0 0 5px #00D9FF, 0 0 10px #00D9FF" },
          to: {
            boxShadow:
              "0 0 20px #00D9FF, 0 0 40px #00D9FF, 0 0 60px #00D9FF",
          },
        },
      },
      boxShadow: {
        glow: "0 0 20px rgba(0,217,255,0.3)",
        "glow-lg": "0 0 40px rgba(0,217,255,0.4)",
        "glow-accent": "0 0 20px rgba(0,255,179,0.3)",
        card: "0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
      },
      borderColor: {
        DEFAULT: "#1E2D4A",
      },
    },
  },
  plugins: [],
};

export default config;
