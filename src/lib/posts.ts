import type { Lang } from '../i18n/ui';

export interface PostLike {
	/** "<lang>/<slug>" as produced by the glob loader. */
	id: string;
	body?: string;
	data: { title: string; pubDate: Date; tags: string[]; draft: boolean };
}

export const langOf = (id: string): Lang => (id.startsWith('es/') ? 'es' : 'en');
export const slugOf = (id: string): string => id.slice(id.indexOf('/') + 1);

const WPM = 230;

/** Reading time in whole minutes (min 1), from the raw MDX body. */
export function readingMinutes(body = ''): number {
	const text = body.replace(/^(import|export)\s.*$/gm, ' ').replace(/<[^>]+>/g, ' ');
	const words = text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
	return Math.max(1, Math.ceil(words / WPM));
}

/** Posts of one language, newest first. Drafts only when includeDrafts. */
export function postsIn<T extends PostLike>(entries: T[], lang: Lang, includeDrafts: boolean): T[] {
	return entries
		.filter((e) => langOf(e.id) === lang && (includeDrafts || !e.data.draft))
		.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

/** `newer` and `older` neighbours of a slug in a newest-first list. */
export function neighbors<T extends PostLike>(sorted: T[], slug: string): { newer?: T; older?: T } {
	const i = sorted.findIndex((p) => slugOf(p.id) === slug);
	if (i < 0) return {};
	return { newer: sorted[i - 1], older: sorted[i + 1] };
}

/** Languages in which a slug exists (drafts count only when includeDrafts). */
export function translationsOf<T extends PostLike>(entries: T[], slug: string, includeDrafts: boolean): Lang[] {
	return (['en', 'es'] as const).filter((l) =>
		entries.some((e) => langOf(e.id) === l && slugOf(e.id) === slug && (includeDrafts || !e.data.draft)),
	);
}

/** Distinct tags, alphabetical. */
export function tagsOf(posts: PostLike[]): string[] {
	return [...new Set(posts.flatMap((p) => p.data.tags))].sort((a, b) => a.localeCompare(b));
}
