/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      colors: {
        ink: {
          DEFAULT: 'rgb(var(--ink-rgb) / <alpha-value>)',
          soft: 'rgb(var(--ink-soft-rgb) / <alpha-value>)',
          mute: 'rgb(var(--ink-mute-rgb) / <alpha-value>)',
        },
        canvas: {
          DEFAULT: 'rgb(var(--canvas-rgb) / <alpha-value>)',
          deep: 'rgb(var(--canvas-deep-rgb) / <alpha-value>)',
          line: 'rgb(var(--canvas-line-rgb) / <alpha-value>)',
        },
        surface: 'rgb(var(--surface-rgb) / <alpha-value>)',
        night: '#0b0b0c',
        paper: {
          DEFAULT: '#fbfaf7',
          deep: '#f4f1ea',
          line: '#e8e4da',
        },
        gold: {
          300: '#f7dd8b',
          400: '#f0c94a',
          500: '#e8b923',
          600: '#c9971c',
          700: '#94700e',
        },
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      boxShadow: {
        soft: '0 24px 70px -32px rgba(11, 11, 12, 0.35)',
        gold: '0 18px 50px -18px rgba(232, 185, 35, 0.55)',
        glass: '0 24px 70px -34px rgba(11, 11, 12, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.85)',
      },
      maxWidth: {
        '8xl': '90rem',
      },
    },
  },
  plugins: [],
}
