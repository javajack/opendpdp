import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

const docs = defineCollection({
  loader: docsLoader(),
  schema: docsSchema({
    extend: z.object({
      status: z.enum(['draft', 'reviewed', 'verified']),
      content_type: z.enum([
        'law',
        'sector',
        'product',
        'architecture',
        'runbook',
        'gtm',
        'reference',
      ]),
      as_of: z.coerce.date(),
      last_verified: z.coerce.date(),
      owners: z.array(z.string()),
      reviewers: z.array(z.string()),
      source_ids: z.array(z.string()),
      control_ids: z.array(z.string()),
      tags: z.array(z.string()),
    }),
  }),
});

export const collections = { docs };
