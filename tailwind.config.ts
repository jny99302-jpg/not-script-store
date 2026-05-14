import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ns: {
          pink: "#ff4fd8",
          purple: "#7c4dff",
          blue: "#3aa9ff",
          ink: "#0b0b12",
        },
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,79,216,.25), 0 0 40px rgba(124,77,255,.25)",
      },
      backgroundImage: {
        "ns-gradient":
          "radial-gradient(1200px 600px at 10% 0%, rgba(255,79,216,.35), transparent 50%), radial-gradient(900px 500px at 90% 10%, rgba(124,77,255,.35), transparent 55%), radial-gradient(900px 500px at 50% 95%, rgba(58,169,255,.25), transparent 55%)",
      },
    },
  },
  plugins: [],
};

export default config;
