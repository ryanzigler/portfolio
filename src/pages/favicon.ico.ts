import type { APIRoute } from 'astro';
import { renderIconPng } from '@/lib/icon';

const ICO_SIZE = 32;
const ICO_HEADER_BYTES = 6;
const ICO_ENTRY_BYTES = 16;

const wrapPngInIco = (png: Buffer) => {
  const imageOffset = ICO_HEADER_BYTES + ICO_ENTRY_BYTES;
  const header = Buffer.alloc(imageOffset);

  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header.writeUInt8(ICO_SIZE, 6);
  header.writeUInt8(ICO_SIZE, 7);
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(imageOffset, 18);

  return Buffer.concat([header, png]);
};

export const GET: APIRoute = async () => {
  const icon = wrapPngInIco(await renderIconPng(ICO_SIZE, 7));

  return new Response(new Uint8Array(icon), {
    headers: { 'Content-Type': 'image/x-icon' },
  });
};
