import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file = one guide. Listing pages, sitemap and structured data pick it up on their own.
const schema = z.object({
  title: z.string().max(90),
  description: z.string().max(170),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  service: z.enum(['meta', 'google', 'shopify', 'b2b', 'audit', 'whatsapp', 'email', 'envios', 'marketplaces', 'apps']),
  translation: z.string().optional(), // slug of the same guide in the other language
  draft: z.boolean().default(false),
});

export const collections = {
  guias: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/guias' }), schema }),
  guides: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/guides' }), schema }),
};
