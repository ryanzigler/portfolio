import type { APIRoute } from 'astro';
import { renderIconPng } from '@/lib/icon';

const APPLE_TOUCH_ICON_SIZE = 180;

export const GET: APIRoute = async () => {
  const icon = await renderIconPng(APPLE_TOUCH_ICON_SIZE, 0);

  return new Response(new Uint8Array(icon), {
    headers: { 'Content-Type': 'image/png' },
  });
};
