import { z } from 'astro/zod';
import { externalLink } from '@/schemas/content';
import { metric } from '@/schemas/metrics';

const timeline = z.object({ caption: z.string() });
export type Timeline = z.output<typeof timeline>;

export const workEntry = z.object({
  description: z.string().max(160),
  link: externalLink.optional(),
  metrics: z.array(metric).min(1).max(4),
  order: z.number().int().positive(),
  role: z.string().max(40),
  stack: z.array(z.string()).min(1),
  summary: z.string(),
  timeline: timeline.optional(),
  title: z.string(),
});
