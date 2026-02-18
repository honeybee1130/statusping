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
        bg: "#09090b",
        up: "#22c55e",
        down: "#ef4444",
        degraded: "#eab308",
        muted: "#a1a1aa",
        card: "#18181b",
        border: "#27272a",
      },
    },
  },
  plugins: [],
};
export default config;
