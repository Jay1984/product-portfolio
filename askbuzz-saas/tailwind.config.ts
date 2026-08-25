import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f8f7ff',
          100: '#f0ebff',
          200: '#e6d9ff',
          300: '#d4b5ff',
          400: '#b980ff',
          500: '#9d4edd',
          600: '#7209b7',
          700: '#560bad',
          800: '#3c096c',
          900: '#240046',
        }
      }
    },
  },
  plugins: [],
}
export default config
