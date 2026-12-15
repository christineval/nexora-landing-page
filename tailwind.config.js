/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        ink: '#17213b',
        muted: '#5a657c',
        paper: '#f6f7fb',
        lilac: '#f0ecff',
        lilacsoft: '#e3dbff',
        line: '#e6e8f0',
        violet: '#6d4de6',
        violetdark: '#5c3bd1',
        deep: '#2e1565',
        deepsoft: '#d9d2ff',
        success: '#147a54',
      },
      boxShadow: {
        dashboard: '0 32px 64px rgba(28, 10, 71, 0.35)',
        card: '0 16px 40px rgba(23, 33, 59, 0.10)',
        soft: '0 10px 30px rgba(23, 33, 59, 0.08)',
      },
    },
  },
  plugins: [],
};
