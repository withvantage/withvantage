import type {APIRoute} from 'astro';

export const GET: APIRoute = () => {
  const site = import.meta.env.SITE || 'https://example.com';
  return new Response(`User-agent: *\nAllow: /\nSitemap: ${site.replace(/\/$/, '')}/sitemap.xml\n`, {
    headers: {'Content-Type': 'text/plain; charset=utf-8'},
  });
};
