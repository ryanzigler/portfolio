import type { APIRoute } from 'astro';
import { buildIconSvg } from '@/lib/icon';

export const GET: APIRoute = () =>
  new Response(buildIconSvg(7), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
