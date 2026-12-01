import sharp from 'sharp';
import { THEME } from '@/data/theme';

const VIEW_BOX_SIZE = 32;

export const buildIconSvg = (cornerRadius: number) =>
  [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VIEW_BOX_SIZE} ${VIEW_BOX_SIZE}">`,
    `<rect width="${VIEW_BOX_SIZE}" height="${VIEW_BOX_SIZE}" rx="${cornerRadius}" fill="${THEME.accent}"/>`,
    `<path d="M10 10h12L10 22h12" fill="none" stroke="${THEME.canvas}" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/>`,
    '</svg>',
  ].join('');

export const renderIconPng = (size: number, cornerRadius: number) =>
  sharp(Buffer.from(buildIconSvg(cornerRadius)), {
    density: (72 * size) / VIEW_BOX_SIZE,
  })
    .resize(size, size)
    .png()
    .toBuffer();
