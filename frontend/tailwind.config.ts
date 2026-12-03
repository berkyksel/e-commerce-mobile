import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#24251d",
        olive: "#5f6841",
        clay: "#b65d3f",
        cream: "#f7f4ec"
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"]
      },
      boxShadow: {
        soft: "0 16px 50px rgba(37, 39, 29, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
