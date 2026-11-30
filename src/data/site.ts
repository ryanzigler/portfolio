export const SITE = {
  description:
    'Ryan Zigler is a Staff Engineer who builds web platforms, developer tooling, and AI applications.',
  domain: 'zigler.xyz',
  name: 'Ryan Zigler',
  repositoryUrl: 'https://github.com/ryanzigler/portfolio',
  role: 'Staff Engineer',
  statement: 'I build web platforms, developer tooling, and AI applications.',
  url: `https://zigler.xyz`,
} as const;

export const CONTACT_LINKS = [
  { href: 'https://github.com/ryanzigler', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/ryanzigler', label: 'LinkedIn' },
  { href: `mailto:ryan@zigler.xyz`, label: 'ryan@zigler.xyz' },
] as const;

export const PROFILE_URLS = CONTACT_LINKS.filter(({ href }) =>
  href.startsWith('https://'),
).map(({ href }) => href);
