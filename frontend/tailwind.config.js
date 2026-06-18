/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Dark canvas (landing)
        canvas: {
          black:   '#080810',
          indigo:  '#0D0B2E',
          twilight:'#1A1040',
          dawn:    '#1E2D5E',
        },
        // Light canvas (chapters 3-4)
        light: {
          cream:   '#F5F0E8',
          paper:   '#FAFAF7',
          warm:    '#EDE8E0',
        },
        // Sentiment colors
        positive: {
          DEFAULT: '#FFB830',
          deep:    '#FF8C00',
          glow:    '#FFD700',
          soft:    '#FFF3CD',
        },
        negative: {
          DEFAULT: '#E63946',
          deep:    '#8B0000',
          glow:    '#FF2D55',
          soft:    '#FFE0E0',
        },
        neutral: {
          DEFAULT: '#A8B2D0',
          deep:    '#4A5580',
          glow:    '#C8D0E8',
          soft:    '#EEF0F8',
        },
        // UI accents
        accent: '#6C63FF',
        'accent-soft': '#9B8FFF',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body:    ['"Inter"', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        '7xl': ['5rem',   { lineHeight: '1.05' }],
        '8xl': ['6rem',   { lineHeight: '1.0'  }],
        '9xl': ['7.5rem', { lineHeight: '1.0'  }],
      },
      animation: {
        'float':       'float 6s ease-in-out infinite',
        'pulse-soft':  'pulse-soft 3s ease-in-out infinite',
        'fade-in':     'fade-in 1.2s ease-out forwards',
        'fade-up':     'fade-up 0.8s ease-out forwards',
        'star-drift':  'star-drift 20s linear infinite',
        'glow-pulse':  'glow-pulse 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.7' },
          '50%':      { opacity: '1' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'star-drift': {
          from: { transform: 'translateY(0)' },
          to:   { transform: 'translateY(-100vh)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,184,48,0.3)' },
          '50%':      { boxShadow: '0 0 40px rgba(255,184,48,0.7)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
        '1200': '1200ms',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
