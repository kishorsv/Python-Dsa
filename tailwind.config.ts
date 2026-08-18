import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Deep black / charcoal — primary ink
        ink: {
          50: "#F4F5F7",
          100: "#E8EAEE",
          200: "#C9CDD6",
          300: "#A5AAB8",
          400: "#7C8294",
          500: "#5B6172",
          600: "#424756",
          700: "#2E323E",
          800: "#1B1E28",
          850: "#15171F",
          900: "#0E1017",
          950: "#07080C"
        },
        // Electric blue — primary accent
        accent: {
          50: "#EEF3FF",
          100: "#DCE6FE",
          200: "#BCCEFD",
          300: "#94ADFB",
          400: "#6B8AF7",
          500: "#4D6BF3",
          600: "#3B4FE0",
          700: "#2E3CB8",
          800: "#26308F",
          900: "#1D245F",
          950: "#12153A"
        },
        // Violet — secondary accent
        violet: {
          100: "#EDE4FE",
          200: "#D9C6FD",
          300: "#BF9DFB",
          400: "#A574F7",
          500: "#8B5CF6",
          600: "#7C3AED",
          700: "#6D28D9",
          800: "#5B21B6",
          900: "#4C1D95"
        },
        // Success green
        success: {
          50: "#EFFBF4",
          100: "#D7F5E3",
          200: "#B0EBC9",
          300: "#7DDBA7",
          400: "#4CC681",
          500: "#22C55E",
          600: "#16A34A",
          700: "#15803D",
          800: "#166534",
          900: "#14532D"
        },
        // Warning amber
        warning: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#FBBF24",
          500: "#F59E0B",
          600: "#D97706",
          700: "#B45309"
        },
        // Error red
        error: {
          50: "#FEF2F2",
          100: "#FEE2E2",
          200: "#FECACA",
          300: "#FCA5A5",
          400: "#F87171",
          500: "#EF4444",
          600: "#DC2626",
          700: "#B91C1C"
        }
      },
      fontFamily: {
        sans: [
          "var(--font-geist-sans)",
          "-apple-system",
          "BlinkMacSystemFont",
          "Inter",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif"
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "JetBrains Mono",
          "Menlo",
          "Consolas",
          "Liberation Mono",
          "monospace"
        ]
      },
      boxShadow: {
        card: "0 1px 2px rgba(0,0,0,0.06), 0 8px 24px -12px rgba(0,0,0,0.25)",
        "card-hover": "0 2px 4px rgba(0,0,0,0.08), 0 20px 44px -16px rgba(0,0,0,0.4)",
        glow: "0 0 0 4px rgba(77,107,243,0.16), 0 8px 32px -8px rgba(77,107,243,0.45)",
        "glow-violet": "0 0 0 4px rgba(139,92,246,0.16), 0 8px 32px -8px rgba(139,92,246,0.45)",
        "glow-success": "0 0 0 4px rgba(34,197,94,0.14)",
        modal: "0 24px 80px -16px rgba(0,0,0,0.55)",
        "inner-top": "inset 0 1px 0 rgba(255,255,255,0.06)"
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.25rem",
        "4xl": "1.75rem"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        "blur-in": {
          "0%": { opacity: "0", filter: "blur(10px)", transform: "translateY(8px)" },
          "100%": { opacity: "1", filter: "blur(0)", transform: "translateY(0)" }
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" }
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.85)", opacity: "0.6" },
          "70%": { transform: "scale(2)", opacity: "0" },
          "100%": { transform: "scale(2)", opacity: "0" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" }
        },
        drift: {
          "0%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(20px,-14px)" },
          "100%": { transform: "translate(0,0)" }
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" }
        },
        "typing-dot": {
          "0%, 60%, 100%": { transform: "translateY(0)", opacity: "0.4" },
          "30%": { transform: "translateY(-4px)", opacity: "1" }
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both",
        "fade-in": "fade-in 0.5s ease both",
        "blur-in": "blur-in 0.7s cubic-bezier(0.16,1,0.3,1) both",
        "scale-in": "scale-in 0.3s cubic-bezier(0.16,1,0.3,1) both",
        shimmer: "shimmer 1.6s linear infinite",
        "pulse-ring": "pulse-ring 2.2s cubic-bezier(0.16,1,0.3,1) infinite",
        float: "float 5s ease-in-out infinite",
        drift: "drift 9s ease-in-out infinite",
        "gradient-shift": "gradient-shift 10s ease infinite",
        "typing-dot": "typing-dot 1.2s ease-in-out infinite",
        "spin-slow": "spin-slow 16s linear infinite",
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite"
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.16,1,0.3,1)"
      }
    }
  },
  plugins: []
};

export default config;
