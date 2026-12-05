// Dev-only sample talks for /preview/talks. Sample posts come from scripts/samples.mjs. Never imported by a production page.
import type { Talk } from '../data/talks';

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
