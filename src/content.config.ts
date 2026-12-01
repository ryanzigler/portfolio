import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { OG_TEXT_LIMITS } from '@/data/og';

const metric = z.object({
  after: z.string(),
  before: z.string().optional(),
  label: z.string(),
});

const work = defineCollection({
  loader: glob({ base: './src/content/work', pattern: '*.md' }),
  schema: z.object({
    description: z.string().max(160),
    link: z.object({ href: z.url(), label: z.string() }).optional(),
    metrics: z.array(metric).min(1).max(4),
    order: z.number().int().positive(),
    role: z.string().max(40),
    stack: z.array(z.string()).min(1),
    summary: z.string().max(OG_TEXT_LIMITS.summary),
    title: z.string().max(OG_TEXT_LIMITS.title),
  }),
});

export const collections = { work };
