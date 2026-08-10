/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        parchment: "#F6F3EB",
        soil: {
          50: "#FBF6EE",
          100: "#F0E4CC",
          400: "#C97F3D",
          500: "#B3672A",
          600: "#8F5220",
        },
        field: {
          50: "#EEF3E9",
          100: "#D7E4CC",
          200: "#AFC99A",
          400: "#5C8B57",
          500: "#3F6B3F",
          600: "#2F5233",
          700: "#1E3B21",
          900: "#122717",
        },
        ink: "#1F2A1D",
        muted: "#6B7566",
        clay: "#B3452C",
        sun: "#D9A441",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Work Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 1px 1px, rgba(31,42,29,0.06) 1px, transparent 0)",
      },
      backgroundSize: {
        grain: "16px 16px",
      },
    },
  },
  plugins: [],
};
