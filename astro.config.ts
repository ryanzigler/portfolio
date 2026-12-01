import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

const { CF_PAGES_BRANCH, CF_PAGES_URL } = process.env;

const config = defineConfig({
  build: {
    format: 'file',
    inlineStylesheets: 'always',
  },
  fonts: [
    {
      cssVariable: '--font-inter-tight',
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      name: 'Inter Tight',
      provider: fontProviders.fontsource(),
      styles: ['normal'],
      subsets: ['latin'],
      weights: ['100 900'],
    },
    {
      cssVariable: '--font-jetbrains-mono',
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      name: 'JetBrains Mono',
      provider: fontProviders.fontsource(),
      styles: ['normal'],
      subsets: ['latin'],
      weights: ['100 900'],
    },
  ],
  integrations: [sitemap()],
  markdown: {
    processor: satteri({ features: { smartPunctuation: false } }),
  },
  site:
    CF_PAGES_URL && CF_PAGES_BRANCH !== 'main'
      ? CF_PAGES_URL
      : 'https://zigler.xyz',
  trailingSlash: 'never',
  vite: {
    plugins: [tailwindcss()],
  },
});

export default config;
