import type { APIRoute } from 'astro';
import { u } from '../lib/url';
import { PARISH } from '../data/parish';

/** Lets a phone add the site to its home screen with the parish name and cross. */
export const GET: APIRoute = () => {
  const manifest = {
    name: PARISH.nameFull,
    short_name: PARISH.name,
    start_url: u('/'),
    scope: u('/'),
    display: 'standalone',
    background_color: '#F3E9D2',
    theme_color: '#F3E9D2',
    icons: [
      { src: u('/icons/icon-192.png'), sizes: '192x192', type: 'image/png' },
      { src: u('/icons/icon-512.png'), sizes: '512x512', type: 'image/png' },
      { src: u('/icons/icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
  return new Response(JSON.stringify(manifest, null, 2), { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } });
};
