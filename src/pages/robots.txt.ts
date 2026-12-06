import type { APIContext } from 'astro';
export function GET({ site }: APIContext) {
  return new Response(`User-agent: *\nAllow: /\nDisallow: /keystatic\n\nSitemap: ${new URL('/sitemap-index.xml', site).href}\n`);
}
