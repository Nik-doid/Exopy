import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(['Announcement', 'Product update', 'Engineering', 'Insight']),
    author: z.string().optional(),
    // Drafts render in `npm run dev` only and never ship in a production build.
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
