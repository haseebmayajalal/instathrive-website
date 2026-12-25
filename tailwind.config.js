/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#111317',
          muted: '#3F444E',
        },
        paper: {
          DEFAULT: '#FAFAF8',
          alt: '#F3F1EC',
          card: '#FFFFFF',
        },
        hairline: '#E6E3DC',
        navy: {
          DEFAULT: '#0F172A',
          light: '#1E293B',
          muted: '#334155',
        },
        brand: {
          red: '#D91119',
          redDark: '#B50D14',
          redLight: '#FEF2F2',
          emerald: '#059669',
          emeraldDark: '#047857',
          emeraldLight: '#ECFDF5',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['Newsreader', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      boxShadow: {
        subtle: '0 1px 2px 0 rgba(17, 19, 23, 0.04), 0 4px 12px -4px rgba(17, 19, 23, 0.04)',
        card: '0 1px 2px 0 rgba(17, 19, 23, 0.05), 0 12px 30px -12px rgba(17, 19, 23, 0.08)',
        elevated: '0 20px 50px -14px rgba(17, 19, 23, 0.16)',
      },
    },
  },
  plugins: [],
};
