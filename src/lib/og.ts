import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';
import { OG_IMAGE_SIZE } from '@/data/og';
import { SITE } from '@/data/site';
import { THEME } from '@/data/theme';

const COLORS = THEME.dark;

const FONT_FILES = [
  {
    file: '@fontsource/geist/files/geist-latin-400-normal.woff',
    name: 'Geist',
    weight: 400,
  },
  {
    file: '@fontsource/geist/files/geist-latin-600-normal.woff',
    name: 'Geist',
    weight: 600,
  },
  {
    file: '@fontsource/geist-mono/files/geist-mono-latin-400-normal.woff',
    name: 'Geist Mono',
    weight: 400,
  },
] as const;

const { resolve } = createRequire(import.meta.url);

const fonts = await Promise.all(
  FONT_FILES.map(async ({ file, name, weight }) => ({
    data: await readFile(resolve(file)),
    name,
    style: 'normal' as const,
    weight,
  })),
);

interface OgImageContent {
  detail: string;
  eyebrow: string;
  title: string;
}

interface OgNode {
  props: {
    children: OgNode[] | string;
    style: Record<string, number | string>;
  };
  type: 'div';
}

const box = (
  style: OgNode['props']['style'],
  children: OgNode['props']['children'],
): OgNode => ({
  props: { children, style: { display: 'flex', ...style } },
  type: 'div',
});

const buildOgTree = ({ detail, eyebrow, title }: OgImageContent) =>
  box(
    {
      backgroundColor: COLORS.canvas,
      boxSizing: 'border-box',
      color: COLORS.ink,
      flexDirection: 'column',
      fontFamily: 'Geist',
      height: '100%',
      justifyContent: 'space-between',
      padding: 80,
      width: '100%',
    },
    [
      box(
        {
          color: COLORS.accent,
          fontFamily: 'Geist Mono',
          fontSize: 28,
          letterSpacing: 2,
          textTransform: 'uppercase',
        },
        eyebrow,
      ),
      box({ flexDirection: 'column', gap: 28 }, [
        box(
          { fontSize: 76, fontWeight: 600, letterSpacing: -2, lineHeight: 1.1 },
          title,
        ),
        box({ color: COLORS.muted, fontSize: 34, lineHeight: 1.4 }, detail),
      ]),
      box(
        {
          borderTop: `2px solid ${COLORS.line}`,
          color: COLORS.muted,
          fontFamily: 'Geist Mono',
          fontSize: 26,
          justifyContent: 'space-between',
          paddingTop: 28,
        },
        [box({}, SITE.name), box({}, SITE.domain)],
      ),
    ],
  );

export const renderOgImage = async (content: OgImageContent) => {
  const svg = await satori(buildOgTree(content), { ...OG_IMAGE_SIZE, fonts });

  return sharp(Buffer.from(svg)).png().toBuffer();
};
