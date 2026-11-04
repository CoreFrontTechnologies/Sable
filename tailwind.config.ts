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
        parchment: {
          50: "#FCFAF6",
          100: "#F8F4EC",
          200: "#F2EBE0",
          300: "#EAE0D2",
          400: "#DDD2C1",
          500: "#C6B7A0",
        },
        ink: {
          950: "#0F0D0C",
          900: "#161311",
          850: "#1D1917",
          800: "#27221F",
          700: "#3D3732",
          600: "#5A524B",
          500: "#756B62",
          400: "#9C9186",
          300: "#C4BBB0",
          200: "#E2DCD3",
          100: "#F0EBE3",
        },
        terracotta: {
          50: "#FDF5F2",
          100: "#F9E8E1",
          200: "#F2D0C2",
          300: "#E6B09B",
          400: "#D3886E",
          500: "#B85D3B",
          600: "#A84B29", // signature Mailwright terracotta rust
          700: "#8E3D20",
          800: "#73331C",
          900: "#5E2B19",
        },
        sand: {
          100: "#F6F2E9",
          200: "#EFE8DA",
          300: "#E5DCC9",
          400: "#D6C9B0",
          border: "#E5DDD0",
          borderDark: "#332D28",
        }
      },
      fontFamily: {
        serif: ["Newsreader", "Playfair Display", "Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["JetBrains Mono", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      boxShadow: {
        'soft': "0 2px 10px rgba(22, 19, 17, 0.04), 0 10px 30px rgba(22, 19, 17, 0.06)",
        'float': "0 20px 40px -15px rgba(22, 19, 17, 0.12)",
        'card-dark': "0 24px 48px -12px rgba(0, 0, 0, 0.35)",
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(to right, rgba(190, 175, 155, 0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(190, 175, 155, 0.18) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid-pattern': '48px 48px',
        'grid-pattern-sm': '28px 28px',
      }
    },
  },
  plugins: [],
};
export default config;
