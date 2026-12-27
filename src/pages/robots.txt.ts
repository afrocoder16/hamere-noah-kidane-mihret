import type { APIRoute } from 'astro';
import { u } from '../lib/url';

/** Let every search engine in, and point it at the list of pages. */
export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://example.invalid');
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${new URL(u('/sitemap.xml'), origin).href}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
