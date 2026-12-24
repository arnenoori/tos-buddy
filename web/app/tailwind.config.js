/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./components/**/*.{ts,tsx}', './pages/**/*.tsx'],
  theme: {
    extend: {
      borderRadius: {
        '5xl': '2.5rem',
      },
      colors: {
        body: '#3f5568',
        edge: '#7d94a3',
        error: '#b42318',
        ink: { DEFAULT: '#023557', hover: '#0a4a75' },
        line: '#d9e6ec',
        quiet: '#5b7083',
        surface: '#eef2ff',
        teal: { DEFAULT: '#3bcebc', deep: '#0f766e' },
      },
      fontFamily: {
        display: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
}
