/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-open-sans)", "Open Sans", "sans-serif"],
        poppins: ["var(--font-poppins)", "Poppins", "sans-serif"],
        pinyon: ["var(--font-pinyon)", "Pinyon Script", "cursive"],
        lato: ["var(--font-lato)", "Lato", "sans-serif"],
      },
      animation: {
        marquee: "marquee 18s linear infinite",
        shine: "shine 3.5s ease-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shine: {
          "0%": { left: "-100%" },
          "60%": { left: "100%" },
          "100%": { left: "100%" },
        },
      },
      borderWidth: {
        3: "3px",
      },
    },
  },
  plugins: [],
};
