export default {
  content: ['./resources/**/*.blade.php', './resources/**/*.js', './resources/**/*.jsx'],
  theme: {
    extend: {
      colors: {
        brand: { 50: '#effcf8', 100: '#d8f7ed', 500: '#169b80', 600: '#10816d', 700: '#126858', 900: '#123f39' }
      },
      boxShadow: { soft: '0 8px 30px rgba(15, 61, 55, .07)' }
    },
  },
  plugins: [],
};
