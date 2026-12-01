import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { homePage, notFoundPage } from '@/schemas/pages';
import { glossaryTerm, site, skillGroup } from '@/schemas/site';
import { workEntry } from '@/schemas/work';

export const collections = {
  glossary: defineCollection({
    loader: file('./src/content/glossary.yaml'),
    schema: glossaryTerm,
  }),
  pages: defineCollection({
    loader: glob({ base: './src/content/pages', pattern: '*.md' }),
    schema: z.discriminatedUnion('layout', [homePage, notFoundPage]),
  }),
  site: defineCollection({
    loader: file('./src/content/site.yaml'),
    schema: site,
  }),
  skills: defineCollection({
    loader: file('./src/content/skills.yaml'),
    schema: skillGroup,
  }),
  work: defineCollection({
    loader: glob({ base: './src/content/work', pattern: '*.md' }),
    schema: workEntry,
  }),
};
