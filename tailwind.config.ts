import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-gabarito)", "system-ui", "sans-serif"],
        display: ["var(--font-gabarito)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        /*
         * GoGreenlight Design System tokens, mirrored from the Figma
         * "Gogreenlight Design System" file (bound colour variables).
         */
        ds: {
          canvas: "hsl(var(--ds-canvas))",
          surface: "hsl(var(--ds-surface))",
          "surface-muted": "hsl(var(--ds-surface-muted))",
          "surface-subtle": "hsl(var(--ds-surface-subtle))",
          strong: "hsl(var(--ds-text-strong))",
          text: "hsl(var(--ds-text))",
          muted: "hsl(var(--ds-text-muted))",
          subtle: "hsl(var(--ds-text-subtle))",
          line: "hsl(var(--ds-border))",
          "line-soft": "hsl(var(--ds-border-soft))",
          green: {
            50: "hsl(var(--ds-green-50))",
            100: "hsl(var(--ds-green-100))",
            200: "hsl(var(--ds-green-200))",
            300: "hsl(var(--ds-green-300))",
            600: "hsl(var(--ds-green-600))",
            700: "hsl(var(--ds-green-700))",
            800: "hsl(var(--ds-green-800))",
            900: "hsl(var(--ds-green-900))",
          },
          amber: {
            100: "hsl(var(--ds-amber-100))",
            500: "hsl(var(--ds-amber-500))",
          },
          red: "hsl(var(--ds-red-500))",
          teal: "hsl(var(--ds-teal-600))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
