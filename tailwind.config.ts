import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1400px" },
    },
    extend: {
      fontFamily: {
        heading: ["Lora", "Georgia", "serif"],
        body:    ["Raleway", "system-ui", "sans-serif"],
      },
      colors: {
        botica: {
          green:      "#3D7A5F",
          "green-lt": "#7BAA7D",
          "green-xs": "#EAF2EB",
          beige:      "#F0EBE0",
          earth:      "#B87B4A",
          "earth-lt": "#F5EBE0",
          cream:      "#FAFAF7",
          stone:      "#6B6459",
          bark:       "#3E2F23",
          white:      "#FFFFFF",
          // Heritage gold — from the actual brand aesthetic
          gold:       "#C8A84B",
          "gold-lt":  "#F7F0DC",
          "gold-dk":  "#9A7A2F",
        },
      },
      borderRadius: {
        xl:   "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        card:        "0 2px 12px rgba(61,122,95,0.08)",
        "card-hover":"0 8px 32px rgba(61,122,95,0.18)",
        soft:        "0 1px 8px rgba(0,0,0,0.06)",
        gold:        "0 4px 20px rgba(200,168,75,0.25)",
      },
      keyframes: {
        fadeInUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideInLeft: {
          "0%":   { opacity: "0", transform: "translateX(-24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%":   { opacity: "0", transform: "translateX(24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%":   { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
        moveHorizontal: {
          "0%":   { transform: "translateX(-50%) translateY(-10%)" },
          "50%":  { transform: "translateX(50%) translateY(10%)" },
          "100%": { transform: "translateX(-50%) translateY(-10%)" },
        },
        moveInCircle: {
          "0%":   { transform: "rotate(0deg)" },
          "50%":  { transform: "rotate(180deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        moveVertical: {
          "0%":   { transform: "translateY(-50%)" },
          "50%":  { transform: "translateY(50%)" },
          "100%": { transform: "translateY(-50%)" },
        },
      },
      animation: {
        "fade-up":     "fadeInUp 0.7s ease-out forwards",
        "fade-in":     "fadeIn 0.6s ease-out forwards",
        "slide-left":  "slideInLeft 0.7s ease-out forwards",
        "slide-right": "slideInRight 0.7s ease-out forwards",
        "scale-in":    "scaleIn 0.5s ease-out forwards",
        shimmer:       "shimmer 1.4s ease-in-out infinite",
        first:         "moveVertical 30s ease infinite",
        second:        "moveInCircle 20s reverse infinite",
        third:         "moveInCircle 40s linear infinite",
        fourth:        "moveHorizontal 40s ease infinite",
        fifth:         "moveInCircle 20s ease infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
