import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/ui';
import { postsIn, translationsOf } from './posts';

export { slugOf, langOf, readingMinutes, neighbors, tagsOf } from './posts';

// Drafts render in dev only.
const drafts = !import.meta.env.PROD;

// ponytail: fixed page size; tag pages stay unpaginated until a tag passes this.
export const PAGE_SIZE = 20;

export const getPosts = async (lang: Lang) => postsIn(await getCollection('blog'), lang, drafts);

export const getTranslations = async (slug: string) => translationsOf(await getCollection('blog'), slug, drafts);

export const postHref = (lang: Lang, slug: string) => (lang === 'es' ? `/es/blog/${slug}` : `/blog/${slug}`);
export const tagHref = (lang: Lang, tag: string) => (lang === 'es' ? `/es/blog/tags/${tag}` : `/blog/tags/${tag}`);

export function formatDate(d: Date, lang: Lang): string {
	return new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeZone: 'UTC' }).format(d);
}
