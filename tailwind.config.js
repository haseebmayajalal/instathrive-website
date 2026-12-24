/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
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
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 1px 2px 0 rgba(15, 23, 42, 0.04), 0 4px 16px -2px rgba(15, 23, 42, 0.05)',
        card: '0 1px 3px 0 rgba(15, 23, 42, 0.05), 0 10px 28px -8px rgba(15, 23, 42, 0.08)',
        elevated: '0 20px 50px -12px rgba(15, 23, 42, 0.18)',
      },
    },
  },
  plugins: [],
};
