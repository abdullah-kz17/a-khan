import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/content/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#153e75", // navy — headings, dark sections
          secondary: "#7cc242", // logo green — accents on navy, buttons (navy text on it: 4.9:1)
          green: "#3b7d1e", // dark green — green TEXT on light backgrounds (5.1:1 on white)
          accent: "#1e293b",
          light: "#f4f8fc",
          dark: "#0f172a",
        },
      },
      fontFamily: {
        body: ["var(--font-body)", "sans-serif"],
        heading: ["var(--font-heading)", "sans-serif"],
      },
      borderRadius: {
        soft: "1rem",
      },
    },
  },
  plugins: [],
};
export default config;
