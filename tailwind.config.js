/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#080810',
          surface: '#10101c',
          surface2: '#18182a',
        },
        primary: {
          DEFAULT: '#00ff88',
          dim: '#00cc6e',
          glow: 'rgba(0,255,136,0.15)',
        },
        secondary: {
          DEFAULT: '#00d4ff',
          dim: '#00aacc',
          glow: 'rgba(0,212,255,0.15)',
        },
        accent: '#ff6b9d',
        warning: '#ffd166',
        error: '#ff4757',
        border: {
          DEFAULT: '#2a2a40',
          bright: '#3a3a55',
        },
        muted: '#8892aa',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'neon-green': '0 0 20px rgba(0,255,136,0.3), 0 0 40px rgba(0,255,136,0.1)',
        'neon-cyan': '0 0 20px rgba(0,212,255,0.3), 0 0 40px rgba(0,212,255,0.1)',
        'neon-pink': '0 0 20px rgba(255,107,157,0.3)',
        'glass': '0 8px 32px rgba(0,0,0,0.4)',
        'brutal': '4px 4px 0px #00ff88',
        'brutal-cyan': '4px 4px 0px #00d4ff',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'scan': 'scan 2s ease-in-out infinite',
        'type': 'type 0.5s steps(1) forwards',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        scan: {
          '0%, 100%': { transform: 'translateY(-100%)' },
          '50%': { transform: 'translateY(100%)' },
        },
        glow: {
          from: { textShadow: '0 0 10px #00ff88' },
          to: { textShadow: '0 0 20px #00ff88, 0 0 40px #00ff88' },
        },
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(0,255,136,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.03) 1px, transparent 1px)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
    },
  },
  plugins: [],
}
