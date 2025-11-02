import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'cosmic-navy': {
          900: '#0f0b1f',
          800: '#1a1333',
          700: '#1e1537',
        },
        'cosmic-purple': {
          500: '#6c5ce7',
        },
        'cosmic-blue': {
          500: '#00b4d8',
        },
        'cosmic-cyan': {
          400: '#00d4ff',
          300: '#00ffff',
        },
        'cosmic-pink': {
          500: '#ff1b6b',
        },
        'cosmic-orange': {
          500: '#ff8c42',
        },
        'cosmic-magenta': {
          500: '#d946ef',
        },
        background: 'var(--background)',
        foreground: 'var(--foreground)',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)'],
        mono: ['var(--font-geist-mono)'],
      },
    },
  },
  plugins: [],
}
export default config