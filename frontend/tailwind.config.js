/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        gold: {
          DEFAULT: '#e8c14a',
          dim: '#c9a832',
          muted: 'rgba(232,193,74,0.15)',
        },
        surface: {
          DEFAULT: '#161616',
          2: '#1e1e1e',
          3: '#141414',
        },
        border: {
          DEFAULT: 'rgba(255,255,255,0.07)',
          2: 'rgba(255,255,255,0.12)',
        }
      },
      animation: {
        'breathe': 'breathe 3s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
        'spin-slow-rev': 'spin 8s linear infinite reverse',
        'float-up': 'floatUp var(--dur) ease-in infinite',
        'drift': 'drift 8s ease-in-out infinite',
        'drift-alt': 'drift 11s ease-in-out infinite reverse',
        'pulse-dot': 'pulseDot 2s infinite',
        'shine': 'shine 2.5s ease-in-out infinite',
        'scan': 'scan 1.8s ease-in-out 3',
        'dot-pulse': 'dotPulse 1.2s ease-in-out infinite',
        'fade-up': 'fadeUp 0.5s cubic-bezier(0.34,1.2,0.64,1) forwards',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(0.85)' },
          '50%': { opacity: '1', transform: 'scale(1.15)' },
        },
        floatUp: {
          '0%': { opacity: '0', transform: 'translateY(0) scale(1)' },
          '10%': { opacity: '0.7' },
          '90%': { opacity: '0.3' },
          '100%': { opacity: '0', transform: 'translateY(-80vh) scale(0)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(-60px,80px) scale(1.1)' },
          '66%': { transform: 'translate(40px,-40px) scale(0.9)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
        shine: {
          '0%': { left: '-100%' },
          '50%, 100%': { left: '150%' },
        },
        scan: {
          '0%': { top: '0', opacity: '0' },
          '10%': { opacity: '0.7' },
          '90%': { opacity: '0.5' },
          '100%': { top: '100%', opacity: '0' },
        },
        dotPulse: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px) scale(0.96)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
