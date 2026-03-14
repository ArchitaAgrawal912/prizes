/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "arcade-bg": "#090014",
        "arcade-card": "rgba(28, 13, 58, 0.8)",
      },
      boxShadow: {
        neon: "0 0 20px rgba(236, 72, 153, 0.35), 0 0 50px rgba(139, 92, 246, 0.25)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
