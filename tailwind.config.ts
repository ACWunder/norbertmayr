import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: '#4B5D4E',
          dark: '#3A4A3D',
          light: '#6B7D6E',
          tint: '#D8DED4',
        },
        wool: {
          DEFAULT: '#F4F0E8',
          warm: '#EFEAE0',
          deep: '#E8E2D4',
        },
        ink: {
          DEFAULT: '#2A2723',
          soft: '#4A453F',
        },
        brass: {
          DEFAULT: '#A88A5C',
          dark: '#8C7048',
        },
        terracotta: {
          DEFAULT: '#B0573D',
          dark: '#8E4530',
          tint: '#EAD5C7',
        },
        clay: '#EBDDC9',
        sand: '#DDD5C5',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        wider2: '0.18em',
      },
      maxWidth: {
        prose: '38rem',
        page: '76rem',
      },
    },
  },
  plugins: [],
};

export default config;
