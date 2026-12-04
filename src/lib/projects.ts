import type { Lang } from '../i18n/ui';
import { langOf, slugOf } from './posts.ts';

export { langOf, slugOf };

export const HOME_COUNT = 4;

export interface ProjectLike {
	/** "<lang>/<slug>" as produced by the glob loader. */
	id: string;
	data: { featured: boolean; order: number; year: string; draft: boolean };
}

/** Latest year in "2026" or "2024–2025". */
const lastYear = (y: string) => Math.max(...(y.match(/\d{4}/g) ?? ['0']).map(Number));

/** Projects of one language: featured first, then `order` desc, then year desc. */
export function projectsIn<T extends ProjectLike>(entries: T[], lang: Lang, includeDrafts: boolean): T[] {
	return entries
		.filter((e) => langOf(e.id) === lang && (includeDrafts || !e.data.draft))
		.sort((a, b) => Number(b.data.featured) - Number(a.data.featured) || b.data.order - a.data.order || lastYear(b.data.year) - lastYear(a.data.year));
}

export const homeProjects = <T>(sorted: T[]): T[] => sorted.slice(0, HOME_COUNT);

/** Languages in which a slug exists (drafts count only when includeDrafts). */
export function projectTranslations<T extends ProjectLike>(entries: T[], slug: string, includeDrafts: boolean): Lang[] {
	return (['en', 'es'] as const).filter((l) => projectsIn(entries, l, includeDrafts).some((e) => slugOf(e.id) === slug));
}

// Drafts render in dev only.
const drafts = () => !import.meta.env?.PROD;

// astro:content only exists inside Astro, so it loads lazily and the pure logic stays testable.
const all = async () => (await import('astro:content')).getCollection('projects');

export const getProjects = async (lang: Lang) => projectsIn(await all(), lang, drafts());

export const getProjectTranslations = async (slug: string) => projectTranslations(await all(), slug, drafts());

export const projectsHref = (lang: Lang) => (lang === 'es' ? '/es/projects' : '/projects');
export const projectHref = (lang: Lang, slug: string) => `${projectsHref(lang)}/${slug}`;
