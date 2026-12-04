import type { Lang } from '../i18n/ui';

const SITE = 'https://kevocodes.dev';
export const PERSON_ID = `${SITE}/#person`;
export const WEBSITE_ID = `${SITE}/#website`;

type Node = Record<string, unknown>;

export const person = (bio: string): Node => ({
	'@type': 'Person',
	'@id': PERSON_ID,
	name: 'kevocodes',
	url: SITE,
	description: bio,
	sameAs: ['https://github.com/kevocodes', 'https://linkedin.com/in/kevocodes'],
});

export const website = (lang: Lang): Node => ({
	'@type': 'WebSite',
	'@id': WEBSITE_ID,
	url: SITE,
	name: 'kevocodes',
	inLanguage: lang,
	publisher: { '@id': PERSON_ID },
});

export interface BlogPostingInput {
	url: string;
	title: string;
	description: string;
	datePublished: Date;
	dateModified?: Date;
	lang: Lang;
	image: string;
	tags: string[];
}

export const blogPosting = (p: BlogPostingInput): Node => ({
	'@type': 'BlogPosting',
	'@id': `${p.url}#post`,
	headline: p.title,
	description: p.description,
	datePublished: p.datePublished.toISOString(),
	dateModified: (p.dateModified ?? p.datePublished).toISOString(),
	inLanguage: p.lang,
	author: { '@id': PERSON_ID },
	publisher: { '@id': PERSON_ID },
	image: p.image,
	url: p.url,
	mainEntityOfPage: p.url,
	isPartOf: { '@id': WEBSITE_ID },
	keywords: p.tags.join(', '),
});

/** `items` are ordered root first; the last one is the current page. */
export const breadcrumbs = (items: { name: string; url: string }[]): Node => ({
	'@type': 'BreadcrumbList',
	itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
});

/** One graph per page, serialised safe to inline in a script tag. */
export const graphJson = (nodes: Node[]): string =>
	JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
