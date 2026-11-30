const DOMAIN = 'zigler.xyz';
const EMAIL = `ryan@${DOMAIN}`;

export const SITE = {
  description:
    'Ryan Zigler is a Staff Engineer who builds web platforms, developer tooling, and AI applications.',
  domain: DOMAIN,
  name: 'Ryan Zigler',
  repositoryUrl: 'https://github.com/ryanzigler/portfolio',
  role: 'Staff Engineer',
  statement: 'I build web platforms, developer tooling, and AI applications.',
  url: `https://${DOMAIN}`,
} as const;

export const CONTACT_LINKS = [
  { href: 'https://github.com/ryanzigler', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/ryanzigler', label: 'LinkedIn' },
  { href: `mailto:${EMAIL}`, label: EMAIL },
] as const;

export const PROFILE_URLS = CONTACT_LINKS.filter(({ href }) =>
  href.startsWith('https://'),
).map(({ href }) => href);
