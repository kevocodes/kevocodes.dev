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

// Language comes from the folder: src/content/projects/{en,es}/<slug>.mdx
const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.mdx' }),
	schema: ({ image }) =>
		z
			.object({
				title: z.string(),
				summary: z.string(),
				year: z.string(),
				role: z.string().optional(),
				stack: z.array(z.string()),
				links: z.object({ live: z.url().optional(), repo: z.url().optional() }).optional(),
				/** Under NDA: no code or links. */
				confidential: z.boolean().default(false),
				cover: image().optional(),
				coverAlt: z.string().optional(),
				featured: z.boolean().default(false),
				order: z.number().default(0),
				draft: z.boolean().default(false),
			})
			.refine((d) => !d.cover || !!d.coverAlt, { message: 'coverAlt is required when cover is set', path: ['coverAlt'] }),
});

export const collections = { blog, projects };
