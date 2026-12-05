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

// Talks and videos: src/content/talks/<slug>.mdx. One entry serves both site languages;
// `lang` is the language it is given in. The body is the abstract or description.
const talks = defineCollection({
	loader: glob({ base: './src/content/talks', pattern: '**/*.mdx' }),
	schema: z
		.object({
			kind: z.enum(['talk', 'video']),
			title: z.string(),
			summary: z.string(),
			/** Day of the talk, or the video's publication date. */
			date: z.coerce.date(),
			lang: z.enum(['en', 'es']),
			/** Talks: event name, place ("San Salvador" or "Online") and its page. */
			event: z.string().optional(),
			place: z.string().optional(),
			eventUrl: z.url().optional(),
			/** Recording: a YouTube video id (embedded) or a link to any other host. */
			youtube: z.string().regex(/^[\w-]{11}$/).optional(),
			videoUrl: z.url().optional(),
			/** e.g. "18 min". */
			duration: z.string().optional(),
			slidesUrl: z.url().optional(),
			repoUrl: z.url().optional(),
			/** Slug of a related blog post. */
			post: z.string().optional(),
			draft: z.boolean().default(false),
		})
		.refine((d) => d.kind === 'talk' || !!(d.youtube || d.videoUrl), { message: 'a video needs youtube or videoUrl', path: ['youtube'] })
		.refine((d) => d.kind === 'video' || !!d.event, { message: 'a talk needs an event', path: ['event'] }),
});

export const collections = { blog, projects, talks };
