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
        feyxli: {
          bg: "#0a0e17",
          surface: "#111827",
          border: "#1f2937",
          muted: "#6b7280",
          blue: "#3b82f6",
          "blue-glow": "#2563eb",
          red: "#ef4444",
          "red-alert": "#dc2626",
          accent: "#22d3ee",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        panel: "0 0 0 1px rgba(59, 130, 246, 0.15), 0 25px 50px -12px rgba(0, 0, 0, 0.5)",
        glow: "0 0 40px rgba(239, 68, 68, 0.25)",
      },
      animation: {
        "pulse-alert": "pulse-alert 1.2s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
      },
      keyframes: {
        "pulse-alert": {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 0 0 rgba(239, 68, 68, 0.6)" },
          "50%": { opacity: "0.92", boxShadow: "0 0 24px 4px rgba(239, 68, 68, 0.35)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
