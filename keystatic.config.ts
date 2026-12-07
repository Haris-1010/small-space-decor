import { config, fields, collection, singleton } from '@keystatic/core';
import { CATEGORIES } from './src/categories';

// Local mode while you run `npm run dev` on your machine.
// GitHub mode on the live site: every "Save" in /keystatic becomes a commit,
// and Vercel rebuilds the site automatically.
// Set PUBLIC_KEYSTATIC_STORAGE=github in .env to run the one-time GitHub App setup locally.
const useLocal = import.meta.env.DEV && import.meta.env.PUBLIC_KEYSTATIC_STORAGE !== 'github';
const repo = (import.meta.env.PUBLIC_GITHUB_REPO || 'Haris-1010/small-space-decor') as `${string}/${string}`;

export default config({
  storage: useLocal ? { kind: 'local' } : { kind: 'github', repo },
  ui: {
    brand: { name: 'Roomlet Admin' },
    navigation: {
      Content: ['posts'],
      Settings: ['settings'],
    },
  },
  collections: {
    posts: collection({
      label: 'Blog Posts',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      columns: ['title', 'publishedDate', 'category'],
      schema: {
        title: fields.slug({
          name: { label: 'Title', validation: { isRequired: true, length: { min: 10, max: 110 } } },
          slug: { label: 'URL slug', description: 'Lowercase words with dashes, e.g. small-bedroom-ideas' },
        }),
        description: fields.text({
          label: 'Meta description (Google + Pinterest)',
          description: '140–160 characters. Include your main keyword.',
          multiline: true,
          validation: { isRequired: true, length: { min: 50, max: 180 } },
        }),
        category: fields.select({
          label: 'Category',
          options: CATEGORIES.map((c) => ({ label: c.name, value: c.slug })),
          defaultValue: CATEGORIES[0].slug,
        }),
        publishedDate: fields.date({ label: 'Published date', description: 'Pick a future date to schedule the post. It goes live automatically on that day.', defaultValue: { kind: 'today' }, validation: { isRequired: true } }),
        updatedDate: fields.date({ label: 'Updated date (optional)' }),
        author: fields.text({ label: 'Author', defaultValue: 'Roomlet Team' }),
        coverImage: fields.image({
          label: 'Cover image (landscape, 1200×800)',
          directory: 'public/images/posts',
          publicPath: '/images/posts/',
        }),
        coverImageUrl: fields.text({
          label: 'Cover image URL (optional)',
          description: 'Use instead of uploading: a full image URL or a Pexels photo id, e.g. 5490384',
        }),
        coverAlt: fields.text({ label: 'Cover image alt text' }),
        pinImage: fields.image({
          label: 'Pinterest image (tall, 1000×1500)',
          description: 'Shown as a "Save to Pinterest" image inside the article.',
          directory: 'public/images/pins',
          publicPath: '/images/pins/',
        }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags / keywords',
          itemLabel: (p) => p.value,
        }),
        faq: fields.array(
          fields.object({
            question: fields.text({ label: 'Question' }),
            answer: fields.text({ label: 'Answer', multiline: true }),
          }),
          { label: 'FAQ (shows on page + Google rich results)', itemLabel: (p) => p.fields.question.value || 'Question' },
        ),
        featured: fields.checkbox({ label: 'Feature on home page', defaultValue: false }),
        draft: fields.checkbox({ label: 'Draft (hidden from site)', defaultValue: false }),
        content: fields.markdoc({
          label: 'Article',
          options: {
            image: { directory: 'public/images/posts', publicPath: '/images/posts/' },
          },
        }),
      },
    }),
  },
  singletons: {
    settings: singleton({
      label: 'Site settings',
      path: 'src/content/settings',
      format: { data: 'json' },
      schema: {
        siteName: fields.text({ label: 'Site name', defaultValue: 'Roomlet' }),
        tagline: fields.text({ label: 'Tagline', defaultValue: 'Small space decor ideas that make tiny homes feel big' }),
        pinterestUrl: fields.url({ label: 'Pinterest profile URL' }),
        contactEmail: fields.text({ label: 'Contact email', defaultValue: 'hello@example.com' }),
      },
    }),
  },
});
