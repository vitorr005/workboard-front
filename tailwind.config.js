/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta de cores do WorkBoard
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#3457D5', // cor principal (azul cobalto)
          600: '#2c46b3',
          700: '#243a93',
          800: '#1d2f78',
          900: '#162260',
        },
        ink: {
          900: '#11161F', // fundo da sidebar
          800: '#1A212C',
          700: '#252D3A',
        },
        surface: '#F5F6F9', // fundo geral da aplicação
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Sora', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(17, 22, 31, 0.06), 0 1px 6px rgba(17, 22, 31, 0.05)',
      },
    },
  },
  plugins: [],
}
