import colors from 'tailwindcss/colors';
import tailwindForms from '@tailwindcss/forms';
import { primaryColorTokens } from './src/theme.js';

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
        'ap-primary-blue': primaryColorTokens(colors.blue),
        'ap-primary-sky': primaryColorTokens(colors.sky),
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
