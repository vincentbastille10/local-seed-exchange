import type { Config } from "tailwindcss";

// premium_green — fresh dark, emerald/teal accents (santé, nutrition, écologie,
// environnement, bien-être). Locked after user validation.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0e1a14",
        surface: "#12241b",
        "surface-2": "#173026",
        line: "rgba(124,160,140,0.18)",
        primary: "#10b981",
        "primary-2": "#34d399",
        accent: "#14b8a6",
        muted: "#93b0a3",
      },
      backgroundImage: {
        "premium-radial":
          "radial-gradient(1200px 600px at 50% -10%, rgba(16,185,129,0.26), transparent 60%), radial-gradient(900px 500px at 85% 5%, rgba(20,184,166,0.16), transparent 55%)",
        "primary-gradient": "linear-gradient(135deg, #10b981 0%, #14b8a6 100%)",
        "text-gradient": "linear-gradient(135deg, #6ee7b7 0%, #5eead4 100%)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(16,185,129,0.25), 0 20px 60px -20px rgba(16,185,129,0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
