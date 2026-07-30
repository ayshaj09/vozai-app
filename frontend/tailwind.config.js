/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#F8FAFC',
          soft: '#FFFFFF',
          raised: '#FFFFFF',
        },
        border: {
          DEFAULT: '#E1E9F7',
        },
        accent: {
          DEFAULT: 'rgb(214 68 239 / 78%)',
          soft: 'rgb(214 68 239 / 10%)',
          foreground: '#FFFFFF',
        },
        muted: {
          DEFAULT: '#93A2BC',
          foreground: '#64748B',
        },
        card: '#FFFFFF',
        navy: {
          DEFAULT: '#0A1730',
          soft: '#12234A',
          border: '#23366A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
      },
      boxShadow: {
        glow: '0 0 0 1px rgb(214 68 239 / 24%), 0 0 24px 0 rgb(214 68 239 / 30%)',
      },
      keyframes: {
        'pulse-slow': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.5 },
        },
        wave: {
          '0%, 100%': { transform: 'scaleY(0.3)' },
          '50%': { transform: 'scaleY(1)' },
        },
      },
      animation: {
        'pulse-slow': 'pulse-slow 2.5s ease-in-out infinite',
        wave: 'wave 1s ease-in-out infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
