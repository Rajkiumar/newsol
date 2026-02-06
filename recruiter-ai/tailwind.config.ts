import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'accent-1': '#A5D8FF',
        'accent-2': '#D0BCFF',
        'accent-3': '#B197FC',
        'primary': '#3B82F6',
        'primary-bg': '#EFF6FF',
        'secondary-bg': '#FFFFFF',
        'secondary': '#F3F4F6',
        'dark-ink': '#000000',
        'dark-secondary-bg': '#404040',
        'dark-secondary': '#737373',
      },
      fontFamily: {
        'display': ['DM Serif Display', 'serif'],
        'body': ['Space Grotesk', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
