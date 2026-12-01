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
      cssVariable: '--font-inter-tight',
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      name: 'Inter Tight',
      options: {
        variants: [
          {
            src: [
              '@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2',
            ],
            style: 'normal',
            weight: '100 900',
          },
        ],
      },
      provider: fontProviders.local(),
    },
    {
      cssVariable: '--font-jetbrains-mono',
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      name: 'JetBrains Mono',
      options: {
        variants: [
          {
            src: [
              '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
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
