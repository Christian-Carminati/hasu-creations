import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@shadcn/ui/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--c-bg)",
        foreground: "var(--c-fg)",

        card: "var(--c-card)",
        "card-foreground": "var(--c-card-fg)",

        popover: "var(--c-popover)",
        "popover-foreground": "var(--c-popover-fg)",

        primary: "var(--c-primary)",
        "primary-foreground": "var(--c-primary-fg)",

        secondary: "var(--c-secondary)",
        "secondary-foreground": "var(--c-secondary-fg)",

        muted: "var(--c-muted)",
        "muted-foreground": "var(--c-muted-fg)",

        accent: "var(--c-accent)",
        "accent-foreground": "var(--c-accent-fg)",

        destructive: "var(--c-destructive)",
        "destructive-foreground": "var(--c-destructive-fg)",

        border: "var(--c-border)",
        input: "var(--c-input)",
        ring: "var(--c-ring)",
      },
      borderRadius: {
        xl: "var(--radius)",
        lg: "calc(var(--radius) - 2px)",
        md: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-in-from-bottom": {
          from: { transform: "translateY(20px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out",
        "slide-in": "slide-in-from-bottom 0.6s ease-out",
      },
    },
  },
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  plugins: [require("tailwindcss-animate")],
};

export default config;
