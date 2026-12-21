import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['in progress', 'ongoing', 'complete', 'idea', 'abandoned']),
    tags: z.array(z.string()).default([]),
    // Lower numbers appear first.
    order: z.number().default(100),
    year: z.number().optional(),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  }),
});

export const collections = { projects };
