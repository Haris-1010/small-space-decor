import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string().default('bedroom'),
    publishedDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional().nullable(),
    author: z.string().default('Cozy Nest Team'),
    coverImage: z.string().optional().nullable(),
    coverImageUrl: z.string().optional().nullable(),
    coverAlt: z.string().optional().nullable(),
    pinImage: z.string().optional().nullable(),
    tags: z.array(z.string()).default([]),
    faq: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
