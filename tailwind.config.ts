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
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-cinzel)", "Times New Roman", "serif"],
      },
      colors: {
        // Harry Potter Theme Colors
        forest: "#1a3c2e",
        gold: "#c9a84c",
        parchment: "#f5f0e8",
        navy: "#0d1b2a",
        crimson: "#8b0000",
        // House Colors
        slytherin: "#1a472a",
        gryffindor: "#740001",
        ravenclaw: "#0e1a40",
        hufflepuff: "#eeb939",
      },
      animation: {
        "float": "float 3s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite",
        "sparkle": "sparkle 2s ease-in-out infinite",
        "unfurl": "unfurl 0.5s ease-out forwards",
        "dust": "dust 4s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 5px #c9a84c, 0 0 10px #c9a84c" },
          "50%": { boxShadow: "0 0 20px #c9a84c, 0 0 30px #c9a84c" },
        },
        sparkle: {
          "0%, 100%": { opacity: "0", transform: "scale(0)" },
          "50%": { opacity: "1", transform: "scale(1)" },
        },
        unfurl: {
          "0%": { transform: "scaleY(0)", opacity: "0" },
          "100%": { transform: "scaleY(1)", opacity: "1" },
        },
        dust: {
          "0%": { transform: "translateY(0) translateX(0)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(-100px) translateX(20px)", opacity: "0" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
