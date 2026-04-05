import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: "hsl(var(--muted))",
        border: "hsl(var(--border))",
        card: "hsl(var(--card))",
        accent: "hsl(var(--accent))",
      },
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "Times New Roman", "serif"],
        body: ["Inter", "Avenir Next", "Segoe UI", "Arial", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px rgba(17, 17, 17, 0.08)",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at 20% 20%, rgba(196, 168, 120, 0.18), transparent 35%), radial-gradient(circle at 80% 10%, rgba(17, 17, 17, 0.12), transparent 30%), linear-gradient(160deg, rgba(250, 247, 241, 1), rgba(244, 239, 229, 1))",
      },
    },
  },
  plugins: [],
};

export default config;
