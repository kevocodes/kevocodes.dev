// Dev-only samples: draft MDX files the dev server shows and production never builds.
// Posts reuse the pipeline fixture's body, so every post page shows headings, code, tables and notes.
// Talks and videos cover every scenario the section handles, plus extra entries across years.
//   node scripts/samples.mjs 30   → 30 sample posts per language, and the sample talks and videos
//   node scripts/samples.mjs --clean
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const TAGS = ['ai', 'architecture', 'testing', 'devops', 'frontend', 'career'];
const arg = process.argv[2] ?? '12';

for (const lang of ['en', 'es']) {
	const dir = `src/content/blog/${lang}`;
	for (const f of readdirSync(dir)) if (f.startsWith('sample-')) rmSync(`${dir}/${f}`);
	if (arg === '--clean') continue;
	const body = readFileSync(`${dir}/hello-pipeline.mdx`, 'utf8').split(/^---$/m).slice(2).join('---');
	const n = Number(arg);
	let day = Date.UTC(2026, 11, 4);
	for (let i = 1; i <= n; i++) {
		const long = i % 3 === 1;
		const title =
			lang === 'es'
				? `Post de prueba ${i}: un título de largo variable${long ? ' que ocupa más de una línea en pantallas chicas' : ''}`
				: `Sample post ${i}: a title of varying length${long ? ' that wraps onto a second line on small screens' : ''}`;
		const description = lang === 'es' ? 'Entrada de prueba. No es contenido real.' : 'Sample entry. Not real content.';
		const tags = [TAGS[i % TAGS.length], ...(i % 2 ? [TAGS[(i + 2) % TAGS.length]] : [])];
		const date = new Date(day).toISOString().slice(0, 10);
		day -= (7 + (i % 3) * 4) * 864e5;
		// Longer bodies on some posts so reading time varies.
		const text = body.repeat(1 + (i % 4));
		const front = `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\npubDate: ${date}\ntags: ${JSON.stringify(tags)}\ndraft: true\n---`;
		writeFileSync(`${dir}/sample-${String(i).padStart(3, '0')}.mdx`, front + text);
	}
}
// Talks and videos. Dates are relative to today, so upcoming ones stay upcoming.
const talksDir = 'src/content/talks';
for (const f of readdirSync(talksDir)) if (f.startsWith('sample-')) rmSync(`${talksDir}/${f}`);
if (arg !== '--clean') {
	const day = (offset) => new Date(Date.now() + offset * 864e5).toISOString().slice(0, 10);
	// Big Buck Bunny (Blender Foundation, CC BY): a safe public video for the embed.
	const YT = 'aqz-KE-bpKQ';
	const scenarios = [
		{ kind: 'talk', title: 'Sample talk: past, recorded on YouTube', date: day(-40), lang: 'es', event: 'Sample Conf 2026', place: 'San Salvador', eventUrl: 'https://example.com/event', youtube: YT, duration: '32 min', slidesUrl: 'https://example.com/slides', repoUrl: 'https://example.com/repo' },
		{ kind: 'talk', title: 'Sample talk: past, not recorded, slides only', date: day(-75), lang: 'en', event: 'Sample Meetup', place: 'Online', slidesUrl: 'https://example.com/slides' },
		{ kind: 'talk', title: 'Sample talk: past, not recorded, nothing but the abstract', date: day(-120), lang: 'es', event: 'Sample Workshop', place: 'Santa Ana' },
		{ kind: 'talk', title: 'Sample talk: upcoming, with an event page', date: day(25), lang: 'es', event: 'Sample Summit 2027', place: 'San Salvador', eventUrl: 'https://example.com/event' },
		{ kind: 'talk', title: 'Sample talk: upcoming, online, no event page yet', date: day(70), lang: 'en', event: 'Sample Online Day', place: 'Online' },
		{ kind: 'video', title: 'Sample video: informative, on YouTube, with code and a related post', date: day(-10), lang: 'es', youtube: YT, duration: '12 min', repoUrl: 'https://example.com/repo', post: 'sample-001' },
		{ kind: 'video', title: 'Sample video: hosted on Vimeo, linked out', date: day(-160), lang: 'en', videoUrl: 'https://vimeo.com/1084537', duration: '9 min' },
		{ kind: 'talk', title: 'Sample talk: past, recording on another site', date: day(-400), lang: 'en', event: 'Sample Conf 2025', place: 'Guatemala City', videoUrl: 'https://example.com/recording', slidesUrl: 'https://example.com/slides' },
	];
	// Extra entries spread over earlier years to see the archive grouping.
	for (let i = 1; i <= 6; i++) {
		const video = i % 2 === 0;
		scenarios.push({ kind: video ? 'video' : 'talk', title: `Sample ${video ? 'video' : 'talk'} ${i} from the archive`, date: day(-200 - i * 90), lang: i % 3 ? 'es' : 'en', ...(video ? { youtube: YT, duration: `${5 + i} min` } : { event: `Sample Meetup #${i}`, place: 'San Salvador' }) });
	}
	const abstract = `This is a sample entry, not real content. It stands in for the abstract or the description.

It explains what the talk or video covers, who it is for and what you take away:

- One idea that frames the problem
- A worked example from a real project
- What to try next
`;
	scenarios.forEach((sc, i) => {
		const front = Object.entries({ ...sc, summary: 'Sample entry for the preview. Not real content.', draft: true })
			.map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
			.join('\n');
		writeFileSync(`${talksDir}/sample-${String(i + 1).padStart(2, '0')}.mdx`, `---\n${front}\n---\n\n${abstract}`);
	});
}

console.log(arg === '--clean' ? 'Sample posts removed.' : `Wrote ${arg} sample posts per language.`);
