/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Brand
        coral: {
          DEFAULT: '#ef6f55',
          50:  '#fdf3f0',
          100: '#fbe5df',
          200: '#f7cbbf',
          300: '#f1a894',
          400: '#eb8469',
          500: '#ef6f55',
          600: '#d4522f',
          700: '#b03e21',
          800: '#8f341c',
          900: '#7a2e1b',
        },
        // Dark theme surfaces
        surface: {
          base:    '#0d0e10',
          card:    '#161719',
          overlay: '#1e2024',
          border:  '#2a2c31',
          hover:   '#252729',
        },
        // Light theme surfaces
        light: {
          base:    '#f7f4ee',
          card:    '#faf8f4',
          overlay: '#fff',
          border:  '#e5e0d8',
          hover:   '#efebe3',
        },
      },
      fontFamily: {
        sans:  ['Inter', 'system-ui', 'sans-serif'],
        mono:  ['"JetBrains Mono"', 'Menlo', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.65rem', { lineHeight: '1rem' }],
      },
      borderRadius: {
        xl2: '1rem',
        xl3: '1.5rem',
      },
      boxShadow: {
        'iso':   '0 4px 24px 0 rgba(0,0,0,0.45)',
        'card':  '0 1px 4px 0 rgba(0,0,0,0.3)',
        'glow':  '0 0 16px 0 rgba(239,111,85,0.25)',
      },
      animation: {
        'slide-in-left':  'slideInLeft 0.25s ease-out',
        'slide-in-right': 'slideInRight 0.25s ease-out',
        'fade-in':        'fadeIn 0.2s ease-out',
        'step-pulse':     'stepPulse 1.5s ease-in-out infinite',
      },
      keyframes: {
        slideInLeft: {
          from: { transform: 'translateX(-100%)', opacity: 0 },
          to:   { transform: 'translateX(0)',     opacity: 1 },
        },
        slideInRight: {
          from: { transform: 'translateX(100%)', opacity: 0 },
          to:   { transform: 'translateX(0)',    opacity: 1 },
        },
        fadeIn: {
          from: { opacity: 0 },
          to:   { opacity: 1 },
        },
        stepPulse: {
          '0%, 100%': { transform: 'scale(1)',    opacity: 1 },
          '50%':      { transform: 'scale(1.05)', opacity: 0.8 },
        },
      },
    },
  },
  plugins: [],
};
