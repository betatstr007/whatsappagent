import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        heading: ["Plus Jakarta Sans", "sans-serif"],
      },
      colors: {
        green: {
          primary: "#25D366",
          dark: "#128C7E",
          deeper: "#075E54",
          light: "#DCF8C6",
          glow: "rgba(37,211,102,0.15)",
        },
        bg: {
          dark: "#0B0F17",
          card: "#141A26",
          card2: "#1A2235",
          sidebar: "#0D1117",
        },
        brand: {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#25D366",
          600: "#128C7E",
          700: "#075E54",
          800: "#064e3b",
          900: "#022c22",
        },
      },
      backgroundImage: {
        "hero-gradient": "radial-gradient(ellipse at top, rgba(37,211,102,0.15) 0%, transparent 60%), radial-gradient(ellipse at bottom right, rgba(18,140,126,0.1) 0%, transparent 50%)",
        "card-gradient": "linear-gradient(135deg, rgba(20,26,38,0.8) 0%, rgba(26,34,53,0.6) 100%)",
        "green-gradient": "linear-gradient(135deg, #128C7E 0%, #25D366 100%)",
      },
      boxShadow: {
        "green-glow": "0 0 30px rgba(37,211,102,0.2)",
        "green-glow-lg": "0 0 60px rgba(37,211,102,0.3)",
        "card": "0 20px 40px rgba(0,0,0,0.3)",
        "card-hover": "0 30px 60px rgba(0,0,0,0.4)",
      },
      animation: {
        "fade-up": "fadeInUp 0.6s ease forwards",
        float: "float 3s ease-in-out infinite",
        "pulse-green": "pulseGreen 2s infinite",
        shimmer: "shimmer 1.5s infinite",
        "slide-in": "slideIn 0.3s ease forwards",
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseGreen: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(37,211,102,0.4)" },
          "50%": { boxShadow: "0 0 0 8px rgba(37,211,102,0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        slideIn: {
          from: { opacity: "0", transform: "translateX(20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
      },
      borderRadius: {
        "2xl": "16px",
        "3xl": "24px",
        "4xl": "32px",
      },
    },
  },
  plugins: [],
};
export default config;
