// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import sitemap from '@astrojs/sitemap';
import keystatic from '@keystatic/astro';
import vercel from '@astrojs/vercel';
import netlify from '@astrojs/netlify';

// Change SITE_URL in Vercel env vars once you buy your domain.
// Netlify sets URL automatically; SITE_URL overrides it (e.g. your own domain).
const site = process.env.SITE_URL || process.env.URL || 'https://small-space-decor.netlify.app';

export default defineConfig({
  site,
  // Pages are pre-rendered (fast + SEO friendly).
  // Only the /keystatic admin routes run on the server.
  output: 'static',
  // Netlify by default; Vercel adapter kept in case you move there later.
  adapter: process.env.VERCEL ? vercel() : netlify(),
  integrations: [
    react(),
    markdoc(),
    keystatic(),
    sitemap({ filter: (page) => !page.includes('/keystatic') }),
  ],
});
