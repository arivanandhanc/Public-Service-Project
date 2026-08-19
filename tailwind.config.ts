import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Calm, civic, trustworthy. Deep indigo primary, warm accent.
        brand: {
          50: '#eef4ff',
          100: '#dbe6ff',
          200: '#bccfff',
          300: '#8fabff',
          400: '#5b7bfa',
          500: '#3a55e6',
          600: '#2b3fc4',
          700: '#24339e',
          800: '#232f7e',
          900: '#212c68',
        },
        accent: {
          50: '#fff7ed',
          100: '#ffedd5',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
        },
      },
      fontSize: {
        // Larger baseline for accessibility.
        base: ['1.0625rem', { lineHeight: '1.65' }],
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      maxWidth: {
        content: '68rem',
      },
    },
  },
  plugins: [],
};

export default config;
