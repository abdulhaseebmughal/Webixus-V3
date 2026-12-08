import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    // `lg` is where the pixel-perfect 1920px desktop canvas takes over (it is then
    // scaled to the viewport width, see .site-canvas in globals.css). Below it the
    // stacked phone/tablet layout is used.
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1280px",
      xl: "1536px",
      "2xl": "1920px",
    },
    extend: {
      colors: {
        cream: "#f5f0ed",
        lime: "#bcea3e",
        // shadcn/ui colour names, mapped onto the Webixus palette (used by components/ui).
        primary: { DEFAULT: "#bcea3e", foreground: "#0a0a0a" },
        secondary: { DEFAULT: "#f5f0ed", foreground: "#0a0a0a" },
        background: "#ffffff",
        foreground: "#0a0a0a",
        card: { DEFAULT: "#ffffff", foreground: "#0a0a0a" },
        muted: { DEFAULT: "#f5f0ed", foreground: "#5f645e" },
        accent: { DEFAULT: "#f4faea", foreground: "#0a0a0a" },
        destructive: { DEFAULT: "#d4493f", foreground: "#ffffff" },
        border: "#e4e6e0",
        input: "#d6d9d2",
        ring: "#8bc43d",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        display: ["var(--font-display)", "serif"],
        serif: ["var(--font-serif)", "serif"],
        didot: ["Didot", "\"Didot LT STD\"", "var(--font-didot)", "\"Bodoni 72\"", "serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
