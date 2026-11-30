import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f7ff',
          100: '#bae7ff',
          500: '#1890ff',
          600: '#096dd9',
          700: '#0050b3',
        },
        secondary: {
          50: '#fff7e6',
          500: '#fa8c16',
          600: '#d46b08',
        },
      },
    },
  },
  plugins: [],
};
export default config;
