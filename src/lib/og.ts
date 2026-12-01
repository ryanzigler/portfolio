import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';
import { OG_IMAGE_SIZE } from '@/data/og';
import { SITE } from '@/data/site';
import { THEME } from '@/data/theme';

const FONT_FILES = [
  {
    file: '@fontsource/inter-tight/files/inter-tight-latin-500-normal.woff',
    name: 'Inter Tight',
    weight: 500,
  },
  {
    file: '@fontsource/inter-tight/files/inter-tight-latin-800-normal.woff',
    name: 'Inter Tight',
    weight: 800,
  },
  {
    file: '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff',
    name: 'JetBrains Mono',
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
      backgroundColor: THEME.canvas,
      boxSizing: 'border-box',
      color: THEME.ink,
      flexDirection: 'column',
      fontFamily: 'Inter Tight',
      height: '100%',
      justifyContent: 'space-between',
      padding: 80,
      width: '100%',
    },
    [
      box(
        {
          color: THEME.accent,
          fontFamily: 'JetBrains Mono',
          fontSize: 28,
        },
        eyebrow,
      ),
      box({ flexDirection: 'column', gap: 28 }, [
        box(
          { fontSize: 84, fontWeight: 800, letterSpacing: -4, lineHeight: 1 },
          title,
        ),
        box(
          { color: THEME.soft, fontSize: 34, fontWeight: 500, lineHeight: 1.4 },
          detail,
        ),
      ]),
      box(
        {
          borderTop: `2px solid ${THEME.line}`,
          color: THEME.muted,
          fontFamily: 'JetBrains Mono',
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
