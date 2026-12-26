import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ground: "var(--ground)",
        panel: "var(--panel)",
        ink: "var(--ink)",
        soft: "var(--soft)",
        line: "var(--line)",
        signal: "var(--signal)",
        "on-signal": "var(--on-signal)",
        band: "var(--band)",
        "on-band": "var(--on-band)",
        "on-band-soft": "var(--on-band-soft)",
      },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      maxWidth: { page: "1200px" },
    },
  },
  plugins: [],
};

export default config;
