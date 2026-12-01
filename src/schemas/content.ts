import { z } from 'astro/zod';

export const highlight = z.object({
  detail: z.string(),
  label: z.string(),
  value: z.string(),
});

export const link = z.object({ href: z.string(), label: z.string() });

export const externalLink = link.extend({ href: z.url() });
