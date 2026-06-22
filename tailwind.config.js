const colors = require('tailwindcss/colors');
const { colorTokens } = require('../actor-app-ds/src/theme/colors');
const { typographyTokens } = require('../actor-app-ds/src/theme/typography');
const { spacingTokens } = require('../actor-app-ds/src/theme/spacing');
const { radiusTokens } = require('../actor-app-ds/src/theme/radius');
const { shadowTokens } = require('../actor-app-ds/src/theme/shadows');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    '../actor-app-ds/src/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: colors.blue,
        ...colorTokens,
      },
      fontFamily: typographyTokens.fontFamily,
      fontSize: typographyTokens.fontSize,
      spacing: spacingTokens,
      borderRadius: radiusTokens,
      boxShadow: shadowTokens,
    },
  },
  plugins: [],
};
