import { fileURLToPath } from 'node:url'

const projectRoot = fileURLToPath(new URL('.', import.meta.url))

/** @type {import('tailwindcss').Config} */
export default {
  content: [`${projectRoot}index.html`, `${projectRoot}src/**/*.{js,jsx}`],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#07080c',
          900: '#0b0d12',
          850: '#10131a',
          800: '#151922',
          700: '#1d232f',
          600: '#2a3140',
        },
        cyan: {
          glow: '#22d3ee',
        },
        ember: {
          DEFAULT: '#fb7a2e',
          light: '#ff9a52',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'grid-fade':
          'linear-gradient(to bottom, transparent, #07080c), linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
        'radial-glow':
          'radial-gradient(circle at center, rgba(34,211,238,0.18), transparent 70%)',
      },
      backgroundSize: {
        grid: '100% 100%, 48px 48px, 48px 48px',
      },
      animation: {
        blob: 'blob 14s infinite ease-in-out',
        'blob-delay': 'blob 14s infinite ease-in-out 4s',
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.95)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      boxShadow: {
        glow: '0 0 40px -5px rgba(34,211,238,0.35)',
        'glow-ember': '0 0 40px -5px rgba(251,122,46,0.35)',
      },
    },
  },
  plugins: [],
}
