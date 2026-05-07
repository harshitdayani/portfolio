/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        head: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        bg: {
          DEFAULT: '#060812',
          2: '#0c1120',
          3: '#111827',
        },
        accent: {
          DEFAULT: '#6366f1',
          2: '#818cf8',
          3: '#a5b4fc',
        },
        teal: '#2dd4bf',
        pink: '#f472b6',
        amber: '#fbbf24',
      },
      animation: {
        'orb-drift': 'orbDrift 12s ease-in-out infinite alternate',
        'orb-drift-2': 'orbDrift 16s ease-in-out infinite alternate-reverse',
        'orb-drift-3': 'orbDrift 20s ease-in-out infinite alternate',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'load-fill': 'loadFill 1.8s ease forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        orbDrift: {
          '0%': { transform: 'translate(0,0) scale(1)' },
          '100%': { transform: 'translate(40px,30px) scale(1.05)' },
        },
        pulseDot: {
          '0%,100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(0.8)' },
        },
        loadFill: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
