import colors from 'tailwindcss/colors';
import tailwindForms from '@tailwindcss/forms';

export default {
  mode: 'jit',
  content: [
    './src/**/*.vue',
  ],
  darkMode: 'media', // or 'media' or 'class'
  theme: {
    extend: {
      colors: {
        'light-blue': colors.sky,
        cyan: colors.cyan,
        zinc: colors.zinc,
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [
    tailwindForms,
  ],
}
