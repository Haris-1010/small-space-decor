import { getCollection } from 'astro:content';

export async function getPublishedPosts() {
  // A post with a future publishedDate stays hidden until that day; the daily rebuild publishes it.
  const now = Date.now();
  const posts = await getCollection('posts', ({ data }) => !data.draft && data.publishedDate.valueOf() <= now);
  return posts.sort((a, b) => b.data.publishedDate.valueOf() - a.data.publishedDate.valueOf());
}

export function readingTime(body: string | undefined) {
  const words = (body || '').replace(/[#>*_|`\-\[\]()!]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 220));
}
