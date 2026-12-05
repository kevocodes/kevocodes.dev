import type { Lang } from '../i18n/ui';

const SITE = 'https://kevocodes.dev';
export const PERSON_ID = `${SITE}/#person`;
export const WEBSITE_ID = `${SITE}/#website`;

type Node = Record<string, unknown>;

export const person = (bio: string): Node => ({
	'@type': 'Person',
	'@id': PERSON_ID,
	name: 'Kevin Escobar',
	alternateName: 'kevocodes',
	jobTitle: 'Software Engineer',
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

/** "32 min", "1 h 5 min" or "2 h" as ISO 8601 (PT1H5M); anything else is undefined. */
export function isoDuration(text?: string): string | undefined {
	const m = text?.trim().match(/^(?:(\d+)\s*h)?\s*(?:(\d+)\s*min)?$/);
	if (!m || (!m[1] && !m[2])) return undefined;
	return `PT${m[1] ? `${Number(m[1])}H` : ''}${m[2] ? `${Number(m[2])}M` : ''}`;
}

export interface TalkInput {
	url: string;
	kind: 'talk' | 'video';
	title: string;
	summary: string;
	date: Date;
	lang: Lang;
	image: string;
	event?: string;
	place?: string;
	eventUrl?: string;
	youtube?: string;
	videoUrl?: string;
	duration?: string;
}

/** A talk is an Event given by the person; a recording (or a video) is a VideoObject linked to it. */
export function talkNodes(p: TalkInput): Node[] {
	const day = p.date.toISOString().slice(0, 10);
	const recorded = !!(p.youtube || p.videoUrl);
	const video: Node | null = recorded
		? {
				'@type': 'VideoObject',
				'@id': `${p.url}#video`,
				name: p.title,
				description: p.summary,
				uploadDate: day,
				inLanguage: p.lang,
				thumbnailUrl: p.youtube ? `https://i.ytimg.com/vi/${p.youtube}/hqdefault.jpg` : p.image,
				contentUrl: p.youtube ? `https://www.youtube.com/watch?v=${p.youtube}` : p.videoUrl,
				embedUrl: p.youtube ? `https://www.youtube-nocookie.com/embed/${p.youtube}` : undefined,
				duration: isoDuration(p.duration),
				creator: { '@id': PERSON_ID },
				url: p.url,
			}
		: null;
	if (p.kind === 'video') return video ? [video] : [];
	const online = p.place?.toLowerCase() === 'online';
	const event: Node = {
		'@type': 'Event',
		'@id': `${p.url}#event`,
		name: p.title,
		description: p.summary,
		startDate: day,
		inLanguage: p.lang,
		image: p.image,
		url: p.url,
		eventStatus: 'https://schema.org/EventScheduled',
		eventAttendanceMode: `https://schema.org/${online ? 'Online' : 'Offline'}EventAttendanceMode`,
		location: online ? { '@type': 'VirtualLocation', url: p.eventUrl ?? p.url } : p.place ? { '@type': 'Place', name: p.place, address: p.place } : undefined,
		performer: { '@id': PERSON_ID },
		superEvent: p.event ? { '@type': 'Event', name: p.event, ...(p.eventUrl && { url: p.eventUrl }) } : undefined,
		recordedIn: video ? { '@id': video['@id'] } : undefined,
	};
	return video ? [event, video] : [event];
}

/** `items` are ordered root first; the last one is the current page. */
export const breadcrumbs = (items: { name: string; url: string }[]): Node => ({
	'@type': 'BreadcrumbList',
	itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
});

/** One graph per page, serialised safe to inline in a script tag. */
export const graphJson = (nodes: Node[]): string =>
	JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
