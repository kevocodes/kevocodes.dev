import assert from 'node:assert/strict';
import { test } from 'node:test';
import { blogPosting, breadcrumbs, graphJson, person, PERSON_ID, website } from './jsonld.ts';
import { renderLlms } from './llms.ts';
import { mdxToMarkdown, postTwin } from './markdown.ts';

const labels = { note: 'Note', warning: 'Warning' };

test('mdxToMarkdown strips imports/exports and turns Callout into a blockquote', () => {
	const md = mdxToMarkdown(
		`import X from './x'\nexport const a = 1\n\nHello\n\n<Callout type="warning">Careful.\nReally.</Callout>\n\n<Callout>Plain</Callout>\n`,
		labels,
	);
	assert.equal(md, 'Hello\n\n> **Warning:** Careful.\n> Really.\n\n> **Note:** Plain');
});

test('postTwin has frontmatter with canonical URL and language', () => {
	const out = postTwin({ title: 'A "q"', description: 'd', date: new Date('2026-12-04'), lang: 'es', path: '/es/blog/x', markdown: 'body' });
	assert.match(out, /^---\ntitle: "A \\"q\\""\n/);
	assert.match(out, /canonical: https:\/\/kevocodes\.dev\/es\/blog\/x\nlanguage: es\n---/);
	assert.match(out, /# A "q"\n\nbody\n$/);
});

test('renderLlms follows llmstxt.org and links .md twins', () => {
	const out = renderLlms('Bio.', [
		{ heading: 'English', pages: [{ title: 'About', path: '/about' }], posts: [{ title: 'P', description: 'desc', path: '/blog/p' }] },
	]);
	assert.equal(out, '# kevocodes\n\n> Bio.\n\n## English\n\n- [About](https://kevocodes.dev/about)\n- [P](https://kevocodes.dev/blog/p.md): desc\n');
});

test('JSON-LD graph parses and links nodes by @id', () => {
	const url = 'https://kevocodes.dev/blog/x';
	const g = JSON.parse(
		graphJson([
			person('bio'),
			website('en'),
			blogPosting({ url, title: 't</script>', description: 'd', datePublished: new Date('2026-12-04'), lang: 'en', image: `${url}.png`, tags: ['a', 'b'] }),
			breadcrumbs([{ name: 'Home', url: 'https://kevocodes.dev' }, { name: 't', url }]),
		]),
	);
	const by = (t: string) => g['@graph'].find((n: { '@type': string }) => n['@type'] === t);
	assert.equal(by('Person')['@id'], PERSON_ID);
	assert.equal(by('Person').sameAs.length, 2);
	assert.equal(by('WebSite').inLanguage, 'en');
	assert.deepEqual(by('BlogPosting').author, { '@id': PERSON_ID });
	assert.equal(by('BlogPosting').keywords, 'a, b');
	assert.equal(by('BlogPosting').headline, 't</script>');
	assert.equal(by('BreadcrumbList').itemListElement[1].position, 2);
	assert.ok(!graphJson([person('<')]).includes('<'));
});
