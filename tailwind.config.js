/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1F33',
          800: '#0F2A44',
          900: '#071422',
        },
        charcoal: '#1E293B',
        safety: {
          DEFAULT: '#F97316',
          600: '#EA580C',
        },
        steel: '#64748B',
        offwhite: '#F8FAFC',
        obsidian: '#050B12',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};