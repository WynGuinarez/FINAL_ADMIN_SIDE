export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'crash-blue': '#0b5cff',
        'crash-dark': '#0a3d99',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
}
