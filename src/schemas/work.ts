import { z } from 'astro/zod';
import { externalLink, highlight } from '@/schemas/content';
import { metric } from '@/schemas/metrics';

export const workEntry = z.object({
  description: z.string().max(160),
  highlight: highlight.optional(),
  link: externalLink.optional(),
  metrics: z.array(metric).min(1).max(4),
  order: z.number().int().positive(),
  role: z.string().max(40),
  stack: z.array(z.string()).min(1),
  summary: z.string(),
  title: z.string(),
});
