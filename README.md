# portfolio

Source for [zigler.xyz](https://zigler.xyz): one home page and four short write-ups.

It is a static Astro site styled with Tailwind v4. It ships no client JavaScript, self-hosts its fonts from npm packages, follows `prefers-color-scheme` for light and dark, and generates its Open Graph images at build time.

## Commands

Requires Node 24 (see `.node-version`) and pnpm.

| Command            | What it does                                              |
| ------------------ | --------------------------------------------------------- |
| `pnpm dev`         | Start the dev server                                      |
| `pnpm build`       | Build the site to `dist/`                                 |
| `pnpm preview`     | Serve `dist/` locally                                     |
| `pnpm check`       | Biome and ESLint, writing every fix they can              |
| `pnpm check:ci`    | The same Biome and ESLint checks without writing anything |
| `pnpm check-types` | `astro check` (types and diagnostics)                     |
| `pnpm lighthouse`  | Lighthouse CI against `dist/`; fails on any score < 100   |
| `pnpm verify`      | `check:ci`, `check-types` and `build`                     |

## Layout

- `src/content/work/` holds the write-ups as Markdown. The frontmatter schema is in `src/content.config.ts`.
- `src/pages/` holds the home page, `/work/[slug]`, the 404 page, `robots.txt` and the `/og/[slug].png` images.
- `src/data/` holds the site metadata, the skills list, and the theme colors (`theme.ts` is the one place they are defined).
- `src/lib/` renders the Open Graph images and the icons at build time.
- `public/_headers` sets the security and cache headers Cloudflare serves.
- `wrangler.jsonc` tells Cloudflare Workers to serve `dist/` as static assets.

## CI

Every pull request runs `pnpm check:ci`, `pnpm check-types`, `pnpm build` and `pnpm lighthouse`. Lighthouse runs with mobile emulation and the job fails if Performance, Accessibility, Best Practices or SEO is under 100.

## Deploy

The site runs on Cloudflare Workers as static assets, with no Worker script. Cloudflare's Git integration builds every push with `pnpm build`; `main` deploys to production and other branches get a preview URL.
