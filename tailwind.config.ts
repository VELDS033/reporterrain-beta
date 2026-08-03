import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#0F7A5C",
          50: "#E8F5F0",
          100: "#CDEBE0",
          200: "#9BD7C1",
          300: "#69C3A2",
          400: "#37AF83",
          500: "#0F7A5C",
          600: "#0C6249",
          700: "#094A37",
          800: "#063124",
          900: "#031912",
        },
        clay: {
          DEFAULT: "#C9622F",
          50: "#FBEEE6",
          500: "#C9622F",
          600: "#A34E25",
        },
        ink: "#0E1F1A",
        sand: "#F6F3EC",
        alert: {
          low: "#2E9E5B",
          mid: "#D9A61C",
          high: "#C9622F",
          critical: "#C0392B",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "ripple": {
          "0%": { transform: "scale(0.9)", opacity: "0.6" },
          "100%": { transform: "scale(1.8)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        ripple: "ripple 1.8s ease-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
