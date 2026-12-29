/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/**/*.html', './public/js/**/*.js'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      colors: {
        brand: {
          blue: '#2563EB',
          blueDark: '#1D4ED8',
          purple: '#7C3AED',
          purpleDark: '#6D28D9'
        }
      },
      boxShadow: {
        soft: '0 10px 32px -12px rgba(15, 23, 42, 0.14)',
        brand: '0 12px 26px -10px rgba(37, 99, 235, 0.45)',
        card: '0 2px 10px -2px rgba(15, 23, 42, 0.05), 0 1px 2px rgba(15, 23, 42, 0.04)'
      }
    }
  },
  plugins: []
};
