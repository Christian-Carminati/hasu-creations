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
    },
  },
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  plugins: [require("tailwindcss-animate")],
};

export default config;
