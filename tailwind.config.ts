import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        aurora:
          "radial-gradient(1200px 600px at 10% 10%, rgba(56,189,248,0.22), transparent 60%)," +
          "radial-gradient(900px 500px at 90% 20%, rgba(167,139,250,0.20), transparent 55%)," +
          "radial-gradient(900px 700px at 40% 90%, rgba(34,197,94,0.14), transparent 60%)," +
          "linear-gradient(120deg, rgba(2,6,23,1), rgba(15,23,42,1))",
      },
      keyframes: {
        gradientShift: {
          "0%": { backgroundPosition: "0% 0%" },
          "50%": { backgroundPosition: "100% 100%" },
          "100%": { backgroundPosition: "0% 0%" },
        },
        floaty: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-18px,0)" },
        },
        slowSpin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        gradientShift: "gradientShift 14s ease-in-out infinite",
        floaty: "floaty 9s ease-in-out infinite",
        slowSpin: "slowSpin 28s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
