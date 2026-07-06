import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Legacy navy (used by other pages)
        navy: {
          950: "#050D1A",
          900: "#0A1628",
          800: "#0D1F38",
          700: "#122548",
          600: "#1A3360",
        },
        // Primary brand colors
        brand: {
          red: "#D71920",
          "red-light": "#E8333A",
          "red-dark": "#A8141A",
        },
        // New dark UI system
        cwcc: {
          black: "#080808",
          dark: "#0F0F0F",
          charcoal: "#161616",
          card: "#1C1C1C",
          border: "#2A2A2A",
          "border-light": "#333333",
          muted: "#666666",
          subtle: "#444444",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      animation: {
        marquee: "marquee 55s linear infinite",
        "marquee-reverse": "marqueeReverse 48s linear infinite",
        "fade-in-up": "fadeInUp 0.8s ease-out forwards",
        "fade-in": "fadeIn 0.6s ease-out forwards",
        float: "float 7s ease-in-out infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeReverse: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(215, 25, 32, 0.3)" },
          "100%": { boxShadow: "0 0 60px rgba(215, 25, 32, 0.6)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
