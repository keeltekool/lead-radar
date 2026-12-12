/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        teal: {
          50:  '#F0FDFA',
          100: '#CCFBF1',
          200: '#99F6E4',
          300: '#5EEAD4',
          400: '#2DD4BF',
          500: '#14B8A6',  // Main accent
          600: '#0D9488',
          700: '#0F766E',
          800: '#115E59',
          900: '#134E4A',
          950: '#0F2B2E',  // Primary dark
        },
      },
      fontFamily: {
        sans: ['DM Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Cascadia Code', 'monospace'],
      },
      borderRadius: {
        'card': '12px',
        'badge': '6px',
        'button': '8px',
        'icon': '10px',
      },
      boxShadow: {
        'card': '0 1px 2px rgba(15, 43, 46, 0.05)',
        'card-hover': '0 8px 30px rgba(20, 184, 166, 0.15)',
        'navbar': '0 1px 3px rgba(15, 43, 46, 0.08)',
      },
    },
  },
  plugins: [],
};
