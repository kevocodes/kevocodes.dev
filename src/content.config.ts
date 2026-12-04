import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Language comes from the folder: src/content/blog/{en,es}/<slug>.mdx
const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.mdx' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		tags: z.array(z.string()),
		draft: z.boolean().default(false),
	}),
});

export const collections = { blog };
