import { z } from 'astro/zod';
import { externalLink, link } from '@/schemas/content';

export const site = z.object({
  contactLabel: z.string(),
  email: z.email(),
  handle: z.string(),
  name: z.string(),
  navigation: z.array(link).min(1),
  profiles: z.array(externalLink).min(1),
  repository: externalLink,
  role: z.string(),
});

export const glossaryTerm = z.object({
  definition: z.string(),
  name: z.string(),
});

export const skillGroup = z.object({
  label: z.string(),
  order: z.number().int().positive(),
  skills: z.array(z.string()).min(1),
});
