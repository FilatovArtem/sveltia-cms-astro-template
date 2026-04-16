import { defineCollection, z } from 'astro:content';

const clips = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    artist: z.string(),
    year: z.number(),
    thumbnail: z.string().optional().default(''),
    videoUrl: z.string().optional().default(''),
    description: z.string().optional().default(''),
    order: z.number().default(0),
    published: z.boolean().default(true),
  }),
});

const ads = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    artist: z.string(),
    year: z.number(),
    thumbnail: z.string().optional().default(''),
    videoUrl: z.string().optional().default(''),
    description: z.string().optional().default(''),
    order: z.number().default(0),
    published: z.boolean().default(true),
  }),
});

export const collections = { clips, ads };
