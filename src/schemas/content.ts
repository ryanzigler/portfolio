import { z } from 'astro/zod';

export const link = z.object({ href: z.string(), label: z.string() });

export const externalLink = link.extend({ href: z.url() });
