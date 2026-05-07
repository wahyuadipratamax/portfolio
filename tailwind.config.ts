import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#FFFFFF",
        "canvas-subtle": "#FAFAFA",
        primary: "#0A0A0A",
        secondary: "#525252",
        tertiary: "#A3A3A3",
        subtle: "#EAEAEA",
        accent: "#1A1A1A",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        // Body scale
        "meta": ["0.8125rem", { lineHeight: "1.4", letterSpacing: "0.02em" }],
        "body-sm": ["0.875rem", { lineHeight: "1.55" }],
        "body": ["1rem", { lineHeight: "1.6" }],
        "body-lg": ["1.125rem", { lineHeight: "1.6" }],
        "body-xl": ["1.25rem", { lineHeight: "1.55" }],
        // Display scale
        "display-sm": ["2.5rem", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        "display": ["3.5rem", { lineHeight: "1.05", letterSpacing: "-0.025em" }],
        "display-lg": ["4.5rem", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        "display-xl": ["5.5rem", { lineHeight: "1.0", letterSpacing: "-0.035em" }],
      },
      letterSpacing: {
        "mono-wide": "0.08em",
      },
      maxWidth: {
        content: "1280px",
        prose: "640px",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;