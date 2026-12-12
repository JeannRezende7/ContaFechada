/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Tinta azul-marinho e neutros quentes de papel
        white: '#FFFDF7',
        ink: {
          DEFAULT: '#16283F',
          50: '#F1EBDD',
          100: '#DED4BF',
          200: '#C7BCA3',
          300: '#778394',
          500: '#4E637C',
          700: '#1D3550',
          900: '#0C1D31',
        },
        paper: {
          DEFAULT: '#FBF7EC',
          dim: '#F3EBD8',
        },
        // Verde profundo de livro-caixa: ação principal e valores positivos
        ledger: {
          50: '#EAF3EC',
          100: '#D7E8DB',
          200: '#B9D8C2',
          400: '#5E9B76',
          500: '#256D46',
          600: '#1E5B3B',
          700: '#17452E',
        },
        // Vermelho tijolo contido: negativo, atraso e exclusão
        signal: {
          50: '#F9ECE8',
          100: '#F1D8D2',
          200: '#E0AEA4',
          400: '#BE5A49',
          500: '#A93428',
          600: '#8C2A20',
          900: '#571D16',
        },
        // Despesa usa terracota apagado, nunca vermelho neon
        expense: {
          50: '#F7E9E2',
          500: '#9C4A38',
          600: '#83402F',
        },
        // Âmbar de carimbo pendente, escuro o bastante para texto pequeno
        pending: {
          50: '#FAF0DC',
          200: '#E8CD97',
          400: '#C98A2D',
          500: '#9A6214',
          600: '#85530F',
          700: '#6E450C',
        },
        // Laranja queimado só para fita e acentos raros
        clay: {
          50: '#F8EBDD',
          200: '#EBC39B',
          400: '#C97A3D',
          500: '#B45F32',
          600: '#964E28',
        },
        mint: {
          50: '#EAF1EE',
          500: '#4E7D74',
          700: '#385E56',
        },
        gold: {
          50: '#F7EFD8',
          100: '#EFE0B8',
          500: '#9A7420',
          700: '#6E5316',
          900: '#46350D',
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
