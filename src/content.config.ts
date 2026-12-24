import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Posts live in src/content/posts/en/ and src/content/posts/zh/.
// The same file name in both folders makes the two language versions of one post.
const posts = defineCollection({
  loader: glob({ pattern: '{en,zh}/**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    // "thought" = a longer essay, "note" = a short note.
    kind: z.enum(['thought', 'note']),
    tags: z.array(z.string()).default([]),
    // One or two lines. Shown under notes in the post list, and in RSS.
    summary: z.string().optional(),
    // Optional cover picture under the title, e.g. /images/my-cover.jpg (put it in public/images/).
    cover: z.string().optional(),
    // Drafts are left out of the site.
    draft: z.boolean().default(false),
  }),
});

const about = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/about' }),
});

export const collections = { posts, about };
