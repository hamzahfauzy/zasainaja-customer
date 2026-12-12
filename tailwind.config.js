export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EFF8FF',
          100: '#DCEEFF',
          500: '#087FDB',
          600: '#006FC4',
          700: '#0053AA',
          800: '#003F85',
        },
        accent: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          500: '#FE7C02',
          600: '#EA6A00',
          700: '#C95600',
        },
      },
    },
  },
  plugins: [],
}