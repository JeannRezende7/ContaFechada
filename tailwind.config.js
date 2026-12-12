/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Green-black neutral scale: text and dark surfaces
        ink: {
          DEFAULT: '#16283F',
          50: '#EEF2F7',
          100: '#D8E1EC',
          300: '#7E93AB',
          500: '#4E637C',
          700: '#1D3550',
          900: '#0C1D31',
        },
        // Soft green-white page background
        paper: {
          DEFAULT: '#FBF7EC',
          dim: '#F3EBD8',
        },
        // Brand green: navigation, selection, actions and positive values
        ledger: {
          50: '#E8F9EF',
          200: '#96E7B5',
          400: '#19D468',
          500: '#00B956',
          600: '#009D49',
          700: '#087B3E',
        },
        // Clear red: negative values, overdue and destructive actions only
        signal: {
          50: '#FFF0F0',
          200: '#FFB8BA',
          400: '#FF5156',
          500: '#F62F35',
          600: '#D91E25',
        },
        // Expense-type selection. Distinct from destructive/error red.
        expense: {
          50: '#FDECEF',
          500: '#E8465A',
          600: '#CE3549',
        },
        // Amber - pending / scheduled
        pending: {
          400: '#F59E0B',
          500: '#B45309',
          700: '#92400E',
        },
        // Orange accent - personality touches: recurring badge, illustrations, highlights
        clay: {
          50: '#FFF7ED',
          200: '#FED7AA',
          400: '#FB923C',
          500: '#F97316',
          600: '#EA580C',
        },
        // Category color: "Outros Recebimentos" (teal, receita subgroup)
        mint: {
          50: '#F0FDFA',
          500: '#14B8A6',
          700: '#0F766E',
        },
        // Category color: "Patrimônio" (gold)
        gold: {
          50: '#FEFCE8',
          500: '#CA8A04',
          700: '#713F12',
        },
      },
      fontFamily: {
        chapter: ['Fraunces', 'Georgia', 'serif'],
        hand: ['Caveat', 'cursive'],
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        ledger: ['"IBM Plex Mono"', 'monospace'],
      },
      fontSize: {
        xs: ['0.875rem', { lineHeight: '1.25rem' }],
        sm: ['1rem', { lineHeight: '1.5rem' }],
        base: ['1.0625rem', { lineHeight: '1.625rem' }],
      },
      borderRadius: {
        card: '10px',
        pill: '999px',
      },
      boxShadow: {
        card: '0 1px 2px rgb(12 29 49 / 0.08), 0 12px 28px -18px rgb(12 29 49 / 0.35)',
        'card-hover': '0 2px 4px rgb(12 29 49 / 0.10), 0 18px 34px -18px rgb(12 29 49 / 0.42)',
        pop: '0 18px 42px -10px rgb(2 15 12 / 0.48)',
      },
    },
  },
  plugins: [],
};
