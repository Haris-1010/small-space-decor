// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import sitemap from '@astrojs/sitemap';
import keystatic from '@keystatic/astro';
import vercel from '@astrojs/vercel';

// Change SITE_URL in Vercel env vars once you buy your domain.
const site = process.env.SITE_URL || 'https://small-space-decor.vercel.app';

export default defineConfig({
  site,
  // Pages are pre-rendered (fast + SEO friendly).
  // Only the /keystatic admin routes run on the server.
  output: 'static',
  adapter: vercel(),
  integrations: [
    react(),
    markdoc(),
    keystatic(),
    sitemap({ filter: (page) => !page.includes('/keystatic') }),
  ],
});
