// Dev-only sample posts: draft MDX files the dev server shows and production never builds.
// They reuse the pipeline fixture's body, so every post page shows headings, code, tables and notes.
//   node scripts/samples.mjs 30   → 30 sample posts per language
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
console.log(arg === '--clean' ? 'Sample posts removed.' : `Wrote ${arg} sample posts per language.`);
