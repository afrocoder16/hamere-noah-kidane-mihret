import type { APIRoute } from 'astro';
import { u } from '../lib/url';

/**
 * The list of pages a search engine should know about.
 *
 * It is built from the page files themselves, so a new page appears here by itself. Two kinds
 * are left out: the 404 page, and the small pages that only forward an old address to a new one
 * (they use the Redirect component).
 */
const files = import.meta.glob('./**/*.astro', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://example.invalid');
  const paths = Object.entries(files)
    .filter(([file, source]) => !file.endsWith('/404.astro') && !/<Redirect\b/.test(source))
    .map(([file]) => file.replace(/^\.\//, '').replace(/\.astro$/, '').replace(/(^|\/)index$/, ''))
    .map((path) => (path === '' ? '/' : `/${path}/`))
    .sort();

  const urls = paths.map((path) => `  <url><loc>${new URL(u(path), origin).href}</loc></url>`).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
