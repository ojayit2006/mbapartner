import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'neo-accent':      '#F5A623',
        'neo-accent-dark': '#D4891A',
        'neo-secondary':   '#FFD93D',
        'neo-muted':       '#C4B5FD',
        'neo-bg':          '#FFFDF5',
        'neo-fg':          '#000000',
      },
      fontFamily: {
        space: ['Space Grotesk', 'sans-serif'],
      },
      boxShadow: {
        'neo-sm':  '4px 4px 0px 0px #000',
        'neo-md':  '8px 8px 0px 0px #000',
        'neo-lg':  '12px 12px 0px 0px #000',
        'neo-xl':  '16px 16px 0px 0px #000',
        'neo-wht': '8px 8px 0px 0px #fff',
      },
      animation: {
        'spin-slow':    'spin 10s linear infinite',
        'spin-med':     'spin 6s linear infinite',
        'marquee':      'marquee 30s linear infinite',
        'float-up':     'float-up 8s ease-in-out infinite',
        'float-down':   'float-down 10s ease-in-out infinite',
        'drift':        'drift 13s ease-in-out infinite',
        'pulse-scale':  'pulse-scale 7s ease-in-out infinite',
        'slide-up':     'slide-up 0.7s cubic-bezier(0.16,1,0.3,1) both',
        'fade-in':      'fade-in 0.8s ease both',
        'pop-in':       'pop-in 0.6s cubic-bezier(0.16,1,0.3,1) both',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
