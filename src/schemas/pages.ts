import { reference } from 'astro:content';
import { z } from 'astro/zod';

const pageHeader = z.object({
  description: z.string().max(160),
  eyebrow: z.string(),
  headline: z.string(),
  headlineAccent: z.string(),
  title: z.string(),
});

const section = z.object({ title: z.string() });
export type Section = z.output<typeof section>;

const how = section.extend({
  ciSteps: z
    .array(z.object({ command: z.string(), detail: z.string() }))
    .min(1),
  intro: z.string(),
  sourceLabel: z.string(),
  techniques: z
    .array(z.object({ effect: z.string(), technique: z.string() }))
    .min(1),
});

const timeline = z.object({ caption: z.string() });
export type Timeline = z.output<typeof timeline>;

export const homePage = pageHeader.extend({
  about: section,
  featured: reference('work'),
  how,
  layout: z.literal('home'),
  lede: z.string(),
  timeline,
  work: section,
});
export type PageHeader = z.output<typeof pageHeader>;

export const notFoundPage = pageHeader.extend({
  layout: z.literal('not-found'),
});
