import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        // Cool neutral surface scale
        ink: {
          DEFAULT: '#0c0e12',
          muted: '#5b6573',
          faint: '#8a94a3',
        },
        surface: {
          base: '#eef1f5',
          panel: '#ffffff',
          inset: '#f5f7fa',
          line: '#dde2e9',
        },
        // One saturated accent: cobalt
        cobalt: {
          DEFAULT: '#2348ff',
          hover: '#1a3ae0',
          soft: '#e7ebff',
        },
        // Quadrant palette — engineered, slightly desaturated
        quad: {
          quick: '#1f9d6b',     // Quick Wins (green)
          strategic: '#2348ff', // Strategic Bets (cobalt/blue)
          fill: '#c98a1a',      // Fill-ins (amber)
          deprioritize: '#7b8595', // Deprioritize (gray)
        },
        warn: '#b8730a',
        // Dedicated error color — cool red, distinct from amber warning
        danger: {
          DEFAULT: '#d4351c',
          hover: '#b32a14',
          soft: '#fcebe9',
        },
      },
      boxShadow: {
        panel: '0 1px 2px rgba(12,14,18,0.04), 0 8px 24px -12px rgba(12,14,18,0.12)',
      },
    },
  },
  plugins: [],
}

export default config
