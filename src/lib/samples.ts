// Dev-only sample data for the /preview pages. Never imported by a production page.
import type { Lang } from '../i18n/ui';
import type { Talk } from '../data/talks';

const TAGS = ['ai', 'architecture', 'testing', 'devops', 'frontend', 'career'];
const WORDS = 'sample text that fills the body so the reading time varies from post to post '.repeat(40);

/** N fake posts, newest first, a week or two apart, with rotating tags and lengths. */
export function samplePosts(n: number, lang: Lang) {
	let day = 4;
	return Array.from({ length: n }, (_, i) => ({
		id: `${lang}/sample-${i + 1}`,
		body: WORDS.repeat(1 + (i % 5)),
		data: {
			title: lang === 'es' ? `Post de prueba ${i + 1}: un título de largo variable${i % 3 === 0 ? ' que ocupa más de una línea en pantallas chicas' : ''}` : `Sample post ${i + 1}: a title of varying length${i % 3 === 0 ? ' that wraps onto a second line on small screens' : ''}`,
			description: lang === 'es' ? 'Entrada de prueba para la vista previa. No es contenido real.' : 'Sample entry for the preview. Not real content.',
			pubDate: new Date(Date.UTC(2026, 11, i ? (day -= 7 + (i % 3) * 4) : day)),
			tags: [TAGS[i % TAGS.length], ...(i % 2 ? [TAGS[(i + 2) % TAGS.length]] : [])],
			draft: false,
		},
	}));
}

/** N fake talks with mixed languages, links and dates (some in the future). */
export function sampleTalks(n: number): Talk[] {
	return Array.from({ length: n }, (_, i) => ({
		title: `Sample talk ${i + 1}${i % 2 ? ': a longer title to see how it wraps' : ''}`,
		event: `Sample Conf ${2026 - Math.floor(i / 3)} · City ${i + 1}`,
		date: new Date(Date.UTC(2027, 1 - i * 2, 14)).toISOString().slice(0, 10),
		lang: i % 2 ? 'es' : 'en',
		slidesUrl: i % 3 !== 2 ? 'https://example.com/slides' : undefined,
		videoUrl: i % 2 === 0 ? 'https://example.com/video' : undefined,
	}));
}
