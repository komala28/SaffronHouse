/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#0a0a0b',
          900: '#121214',
          800: '#1a1a1d',
          700: '#26262b',
          600: '#3a3a42',
        },
        gold: {
          50: '#fbf7ee',
          100: '#f5ecd6',
          200: '#ebd9ad',
          300: '#dcc07a',
          400: '#cfa84f',
          500: '#c2932f', // primary gold
          600: '#a87a25',
          700: '#855f21',
          800: '#6b4d20',
          900: '#593f1e',
        },
        cream: {
          50: '#fdfcfa',
          100: '#f8f5ef',
          200: '#f1ebe1',
          300: '#e7ddca',
        },
        sage: {
          400: '#7c9a6b',
          500: '#5f8a4e',
          600: '#4a6f3c',
        },
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(0,0,0,0.18)',
        gold: '0 12px 30px -10px rgba(194,147,47,0.45)',
        card: '0 20px 50px -20px rgba(0,0,0,0.35)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      keyframes: {
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        floaty: 'floaty 4s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        'fade-up': 'fade-up 0.6s ease-out both',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(90deg,#cfa84f,#c2932f,#a87a25)',
      },
    },
  },
  plugins: [],
};
