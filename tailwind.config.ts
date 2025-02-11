import { type Config } from "tailwindcss";
import { fontFamily } from "tailwindcss/defaultTheme";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        retro: ["'Press Start 2P'", ...fontFamily.sans], // 🎮 Retro style
        modern: ["'Poppins'", ...fontFamily.sans], // ✨ Trendy modern style
      },
      colors: {
        neonBlue: "#00FFFF",
        retroPink: "#FF00FF",
        darkBg: "#1E1E1E",
        lightBg: "#F5F5F5",
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("@tailwindcss/forms"),
    require("@tailwindcss/aspect-ratio"),
  ],
};

export default config;
