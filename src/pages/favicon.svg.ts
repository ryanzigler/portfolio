import type { APIRoute } from 'astro';
import { buildIconSvg } from '@/lib/icon';

export const GET: APIRoute = () =>
  new Response(buildIconSvg({ cornerRadius: 7, followsColorScheme: true }), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
