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
        bg: {
          base: "#0a0a0c",
          header: "#18181a",
          panel: "#1f1f22",
          "panel-light": "#e8e8ea",
          card: "#ffffff",
        },
        ink: {
          primary: "#ffffff",
          secondary: "#a0a0a8",
          muted: "#6b6b72",
          dark: "#1a1a1c",
        },
        accent: {
          yellow: "#f5e60a",
          orange: "#ff9a3c",
          cyan: "#5fb9d4",
          green: "#4ade80",
          purple: "#a855f7",
        },
        rarity: {
          "4": "#3b82f6",
          "5": "#a855f7",
          "6": "#f59e0b",
          special: "#f5e60a",
        },
        endfield: {
          surface: "#141416",
          "surface-hover": "#1c1c20",
          border: "rgba(255,255,255,0.06)",
          "border-hover": "rgba(255,255,255,0.12)",
          "glow-yellow": "rgba(245,230,10,0.25)",
          "glow-cyan": "rgba(95,185,212,0.25)",
          "glow-orange": "rgba(255,154,60,0.25)",
          "glow-purple": "rgba(168,85,247,0.25)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-archivo-black)", "Impact", "sans-serif"],
      },
      letterSpacing: {
        wider: "0.08em",
        widest: "0.2em",
      },
      keyframes: {
        "fog-drift": {
          "0%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(2%,1%,0)" },
          "100%": { transform: "translate3d(0,0,0)" },
        },
        "barcode-pulse": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        "scan-line": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        "glitch": {
          "0%": { transform: "translate(0)" },
          "20%": { transform: "translate(-1px, 1px)" },
          "40%": { transform: "translate(1px, -1px)" },
          "60%": { transform: "translate(-1px, -1px)" },
          "80%": { transform: "translate(1px, 1px)" },
          "100%": { transform: "translate(0)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(0.85)" },
        },
        "data-stream": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fog-drift": "fog-drift 18s ease-in-out infinite",
        "barcode-pulse": "barcode-pulse 3s ease-in-out infinite",
        "scan-line": "scan-line 3s ease-in-out infinite",
        "glitch": "glitch 0.3s ease-in-out 2",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        "data-stream": "data-stream 20s linear infinite",
        "fade-in-up": "fade-in-up 0.4s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
