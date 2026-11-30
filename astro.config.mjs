import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';
import { SITE } from './src/data/site.ts';

const PRODUCTION_BRANCH = 'main';

const { CF_PAGES_BRANCH, CF_PAGES_URL } = process.env;
const isPreviewDeploy =
  CF_PAGES_URL !== undefined && CF_PAGES_BRANCH !== PRODUCTION_BRANCH;

const VARIABLE_WEIGHT_RANGE = '100 900';

export default defineConfig({
  build: {
    inlineStylesheets: 'always',
  },
  fonts: [
    {
      cssVariable: '--font-geist',
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      name: 'Geist',
      options: {
        variants: [
          {
            src: [
              '@fontsource-variable/geist/files/geist-latin-wght-normal.woff2',
            ],
            style: 'normal',
            weight: VARIABLE_WEIGHT_RANGE,
          },
        ],
      },
      provider: fontProviders.local(),
    },
    {
      cssVariable: '--font-geist-mono',
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      name: 'Geist Mono',
      options: {
        variants: [
          {
            src: [
              '@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2',
            ],
            style: 'normal',
            weight: VARIABLE_WEIGHT_RANGE,
          },
        ],
      },
      provider: fontProviders.local(),
    },
  ],
  integrations: [sitemap()],
  markdown: {
    processor: satteri({ features: { smartPunctuation: false } }),
  },
  site: isPreviewDeploy ? CF_PAGES_URL : SITE.url,
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
});
