import * as astroParser from 'astro-eslint-parser';
import { defineConfig } from 'eslint/config';
import eslintPluginBetterTailwindcss from 'eslint-plugin-better-tailwindcss';
import { parser } from 'typescript-eslint';

const config = defineConfig([
  {
    ignores: ['**/node_modules', '**/.github', '**/dist', '**/.astro'],
  },
  {
    extends: [eslintPluginBetterTailwindcss.configs.recommended],
    rules: {
      'better-tailwindcss/enforce-consistent-line-wrapping': 'off',
      'better-tailwindcss/no-unknown-classes': [
        'error',
        {
          ignore: [],
        },
      ],
    },
    settings: {
      'better-tailwindcss': {
        detectComponentClasses: true,
        entryPoint: 'src/styles/global.css',
      },
    },
  },
  {
    files: ['**/*.{ts,tsx,mts}'],
    languageOptions: {
      parser,
    },
  },
  {
    files: ['**/*.astro'],
    languageOptions: {
      parser: astroParser,
      parserOptions: {
        parser,
      },
    },
  },
]);

export default config;
