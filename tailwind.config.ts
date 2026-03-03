import type { Config } from "tailwindcss";

const config = {
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        balloon: {
          sky: "#00BFFF", // Azul Céu
          sun: "#FFD700", // Amarelo Sol
          candy: "#FF69B4", // Rosa choque suave
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "calc(var(--radius) + 4px)",
        "2xl": "calc(var(--radius) + 8px)",
        "3xl": "calc(var(--radius) + 12px)",
        "4xl": "calc(var(--radius) + 16px)",
      },
      boxShadow: {
        playful:
          "0 10px 25px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.02)",
      },
    },
  },
  plugins: {},
} satisfies Config;

export default config;

