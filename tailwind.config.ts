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
        ivory: "#FAF7F2",
        linen: "#F3EDE4",
        alabaster: "#FFFDF9",
        espresso: "#211A16",
        umber: "#6B5B51",
        champagne: "#B58E58",
        "champagne-deep": "#8F6B3A",
        blush: "#DFC5BE",
        sand: "#E4D9CB",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        editorial: "0 20px 60px -25px rgba(33, 26, 22, 0.14)",
        "editorial-sm": "0 10px 30px -15px rgba(33, 26, 22, 0.12)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 34s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
