import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';
import { SITE } from './src/data/site.ts';

const { CF_PAGES_BRANCH, CF_PAGES_URL } = process.env;

const config = defineConfig({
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
            weight: '100 900',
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
            weight: '100 900',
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
  site: CF_PAGES_URL && CF_PAGES_BRANCH !== 'main' ? CF_PAGES_URL : SITE.url,
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()],
  },
});

export default config;
