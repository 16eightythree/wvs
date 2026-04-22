/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        coral: {
          50:  '#fdf4f1',
          100: '#fbe3dc',
          200: '#f6c4b6',
          300: '#f0a087',
          400: '#ea8366',
          500: '#e8775a',
          600: '#d15a3e',
          700: '#a94630',
          800: '#7e3323',
          900: '#521f14',
        },
      },
      fontFamily: {
        sans: ['Pretendard', 'Noto Sans KR', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 8px rgba(17,17,17,0.04), 0 1px 2px rgba(17,17,17,0.06)',
        lift: '0 8px 24px rgba(17,17,17,0.08), 0 2px 6px rgba(17,17,17,0.06)',
      },
      animation: {
        'pop': 'pop 360ms cubic-bezier(0.22, 1, 0.36, 1)',
        'wiggle': 'wiggle 2.4s ease-in-out infinite',
        'float': 'float 3.6s ease-in-out infinite',
        'confetti': 'confetti 900ms ease-out forwards',
      },
      keyframes: {
        pop: {
          '0%':   { transform: 'scale(0.9)', opacity: 0 },
          '60%':  { transform: 'scale(1.04)', opacity: 1 },
          '100%': { transform: 'scale(1)',  opacity: 1 },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%':      { transform: 'rotate(2deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-6px)' },
        },
        confetti: {
          '0%':   { transform: 'translateY(0) rotate(0)', opacity: 1 },
          '100%': { transform: 'translateY(120px) rotate(360deg)', opacity: 0 },
        },
      },
    },
  },
  plugins: [],
}
