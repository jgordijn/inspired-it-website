/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f172a',
        accent: '#3b82f6',
        // Tokens for the design variants. Each variant sets the --v-* values on its root element.
        v: {
          bg: 'var(--v-bg)',
          panel: 'var(--v-panel)',
          ink: 'var(--v-ink)',
          mute: 'var(--v-mute)',
          line: 'var(--v-line)',
          acc: 'var(--v-acc)',
          accink: 'var(--v-accink)',
        },
      },
      fontFamily: {
        archivo: ['var(--f-archivo)', 'Arial', 'sans-serif'],
        geist: ['var(--f-geist)', 'system-ui', 'sans-serif'],
        'geist-mono': ['var(--f-geist-mono)', 'ui-monospace', 'monospace'],
        gabarito: ['var(--f-gabarito)', 'system-ui', 'sans-serif'],
        figtree: ['var(--f-figtree)', 'system-ui', 'sans-serif'],
        anton: ['var(--f-anton)', 'Impact', 'sans-serif'],
        barlow: ['var(--f-barlow)', 'Arial', 'sans-serif'],
        besley: ['var(--f-besley)', 'Georgia', 'serif'],
        literata: ['var(--f-literata)', 'Georgia', 'serif'],
        michroma: ['var(--f-michroma)', 'Verdana', 'sans-serif'],
        instrument: ['var(--f-instrument)', 'system-ui', 'sans-serif'],
        jetbrains: ['var(--f-jetbrains)', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        'v-rise': { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'none' } },
      },
      animation: {
        'v-rise': 'v-rise 320ms cubic-bezier(.2,.7,.2,1) both',
      },
      typography: (theme: (path: string) => string) => ({
        DEFAULT: {
          css: {
            color: theme('colors.gray.700'),
            a: {
              color: theme('colors.accent'),
              '&:hover': {
                color: theme('colors.blue.600'),
              },
            },
            h1: {
              color: theme('colors.gray.900'),
            },
            h2: {
              color: theme('colors.gray.900'),
            },
            h3: {
              color: theme('colors.gray.900'),
            },
            code: {
              color: theme('colors.red.600'),
              backgroundColor: theme('colors.gray.100'),
              padding: '2px 6px',
              borderRadius: '3px',
              fontWeight: '500',
            },
            'code::before': {
              content: '""',
            },
            'code::after': {
              content: '""',
            },
            pre: {
              backgroundColor: theme('colors.gray.900'),
              color: theme('colors.gray.100'),
              overflowX: 'auto',
            },
          },
        },
      }),
    },
  },
  plugins: [],
};
