// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require("eslint/config");
const babelParser = require("@babel/eslint-parser");
const expo = require("eslint-config-expo");
const eslintPluginPrettierRecommended = require("eslint-plugin-prettier/recommended");

module.exports = defineConfig([
  ...expo, // Spread the array if expoConfig is an array of objects
  eslintPluginPrettierRecommended,
  {
    // Apply this parser specifically to JS/TS files to handle decorators
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          babelrc: false,
          configFile: false,
          // WatermelonDB requires legacy: true
          plugins: [["@babel/plugin-proposal-decorators", { legacy: true }]],
        },
      },
    },
  },
  {
    ignores: ["dist/*"],
  },
]);
