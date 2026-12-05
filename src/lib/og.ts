import { readFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';

// satori reads woff/ttf, not woff2. Paths resolve from the project root (build cwd).
const font = (w: number) => readFileSync(`node_modules/@fontsource/sora/files/sora-latin-${w}-normal.woff`);
const wordmark = `data:image/svg+xml;base64,${readFileSync('src/assets/brand/kevocodes-wordmark-reversed.svg').toString('base64')}`;

const fonts = [
	{ name: 'Sora', data: font(400), weight: 400 as const },
	{ name: 'Sora', data: font(700), weight: 700 as const },
];

/** 1200x630 brand card: #0B0D12 ground, #F6F6F3 text; the one #1F6BFF square is the wordmark's.
 *  `kicker` is an optional muted line under the title (talks: kind, date, event). */
export async function ogImage(title?: string, kicker?: string): Promise<Uint8Array<ArrayBuffer>> {
	const n = title?.length ?? 0;
	const size = n > 90 ? 52 : n > 50 ? 60 : 72;
	const tree = {
		type: 'div',
		props: {
			style: { display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', gap: 72, width: '100%', height: '100%', background: '#0B0D12', color: '#F6F6F3', padding: 80, fontFamily: 'Sora' },
			children: [
				{ type: 'img', props: { src: wordmark, width: 240, height: 37 } },
				title
					? { type: 'div', props: { style: { display: 'flex', fontSize: size, fontWeight: 700, lineHeight: 1.15, letterSpacing: -1.5, maxWidth: 1000 }, children: title } }
					: { type: 'div', props: { style: { display: 'flex', fontSize: 40, color: '#8A8F9A' }, children: 'Software engineer · Full stack & AI' } },
				...(kicker ? [{ type: 'div', props: { style: { display: 'flex', fontSize: 32, color: '#8A8F9A' }, children: kicker } }] : []),
			],
		},
	};
	const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
	return new Uint8Array(new Resvg(svg).render().asPng());
}
