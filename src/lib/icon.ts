import sharp from 'sharp';
import { THEME } from '@/data/theme';

const VIEW_BOX_SIZE = 32;
const MONOGRAM_PATH = 'M10 10h12L10 22h12';

interface IconOptions {
  cornerRadius: number;
  followsColorScheme: boolean;
}

const getIconStyles = (followsColorScheme: boolean) => {
  const lightStyles = `rect{fill:${THEME.light.ink}}path{stroke:${THEME.light.canvas}}`;

  if (!followsColorScheme) {
    return lightStyles;
  }

  const darkStyles = `rect{fill:${THEME.dark.ink}}path{stroke:${THEME.dark.canvas}}`;

  return `${lightStyles}@media (prefers-color-scheme:dark){${darkStyles}}`;
};

export const buildIconSvg = ({
  cornerRadius,
  followsColorScheme,
}: IconOptions) =>
  [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VIEW_BOX_SIZE} ${VIEW_BOX_SIZE}">`,
    `<style>${getIconStyles(followsColorScheme)}</style>`,
    `<rect width="${VIEW_BOX_SIZE}" height="${VIEW_BOX_SIZE}" rx="${cornerRadius}"/>`,
    `<path d="${MONOGRAM_PATH}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/>`,
    '</svg>',
  ].join('');

export const renderIconPng = (size: number, cornerRadius: number) =>
  sharp(
    Buffer.from(buildIconSvg({ cornerRadius, followsColorScheme: false })),
    {
      density: (72 * size) / VIEW_BOX_SIZE,
    },
  )
    .resize(size, size)
    .png()
    .toBuffer();
