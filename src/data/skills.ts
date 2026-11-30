export const SKILL_GROUPS = [
  {
    label: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    label: 'Frontend',
    skills: [
      'React',
      'Astro',
      'Next.js',
      'Tailwind CSS',
      'SSR',
      'Static generation',
      'Hydration',
    ],
  },
  {
    label: 'Backend and APIs',
    skills: [
      'Node.js',
      'Hono',
      'Express',
      'PostgreSQL',
      'BigQuery',
      'REST',
      'GraphQL',
    ],
  },
  {
    label: 'Tooling',
    skills: ['Vite', 'esbuild', 'Rollup', 'pnpm', 'Vitest', 'Playwright'],
  },
  {
    label: 'AI',
    skills: ['Anthropic API', 'MCP servers', 'Claude Code skills and hooks'],
  },
  {
    label: 'CMS',
    skills: ['Contentful', 'Sanity', 'Strapi'],
  },
  {
    label: 'Platforms',
    skills: ['Cloudflare', 'Vercel', 'AWS', 'Docker', 'Sentry', 'PostHog'],
  },
] as const;
