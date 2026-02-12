/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'valentine-pink': '#FFB6C1',
        'valentine-light': '#FFF0F5',
        'valentine-dark': '#FF69B4',
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'float-heart': 'floatHeart 3s ease-in forwards',
      },
      keyframes: {
        floatHeart: {
          '0%': { transform: 'translateY(0) scale(0)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(-100vh) scale(1)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
