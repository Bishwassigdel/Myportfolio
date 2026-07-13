/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#050508",
        surface: "rgba(255,255,255,0.04)",
        border: "rgba(255,255,255,0.08)",
        accent: "#7c3aed",
        accent2: "#06b6d4",
        accent3: "#f59e0b",
        text: "#e2e8f0",
        muted: "#64748b",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-fira)", "monospace"],
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulse2: "pulse2 2s infinite",
        spin6: "spin 6s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(30px,-20px) scale(1.05)" },
          "66%": { transform: "translate(-20px,30px) scale(0.95)" },
        },
        pulse2: {
          "0%, 100%": { opacity: 1, transform: "scale(1)" },
          "50%": { opacity: 0.4, transform: "scale(0.8)" },
        },
      },
    },
  },
  plugins: [],
};
