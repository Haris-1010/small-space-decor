import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import settings from '../content/settings.json';
import { getPublishedPosts } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: settings.siteName,
    description: settings.tagline,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.publishedDate,
      link: `/blog/${p.id}/`,
    })),
  });
}
