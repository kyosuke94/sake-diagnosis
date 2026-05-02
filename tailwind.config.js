/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        washi: "#F9F8F6",
        enji: "#A63D40",
        ai: "#1E3A5F",
        matcha: "#4A6B54",
        sumi: "#2C2825",
        kincha: "#C4A574",
      },
      fontFamily: {
        serif: ['"Shippori Mincho"', '"Noto Serif JP"', "serif"],
        sans: ['"Zen Kaku Gothic New"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 24px -4px rgba(30, 58, 95, 0.12), 0 2px 8px -2px rgba(0,0,0,0.06)",
        card: "0 1px 0 rgba(255,255,255,0.9) inset, 0 8px 32px -8px rgba(30, 58, 95, 0.15)",
      },
      animation: {
        "fade-up": "fadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "fade-in": "fadeIn 0.45s ease-out forwards",
        pulseSoft: "pulseSoft 2.4s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.03)" },
        },
      },
    },
  },
  plugins: [],
};
