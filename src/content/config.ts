import { defineCollection } from 'astro:content';

import { glob, file } from 'astro/loaders';

import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({
    base: './src/content/projects',
    pattern: '**/*.yaml'
  }),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    'name-en': z.string().optional(),
    desc: z.string(),
    top: z.boolean().optional(),
    url: z.string().optional(),
    os: z.boolean(),
    repo: z.string().optional(),
    alive: z.boolean()
  })
});

export const collections = { projects };
