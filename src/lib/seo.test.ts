import assert from 'node:assert/strict';
import { test } from 'node:test';
import { blogPosting, breadcrumbs, graphJson, isoDuration, person, PERSON_ID, talkNodes, website } from './jsonld.ts';
import { renderLlms } from './llms.ts';
import { mdxToMarkdown, postTwin, talkTwin } from './markdown.ts';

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

test('isoDuration turns "32 min" and "1 h 5 min" into ISO 8601, else undefined', () => {
	assert.equal(isoDuration('32 min'), 'PT32M');
	assert.equal(isoDuration('1 h 5 min'), 'PT1H5M');
	assert.equal(isoDuration('2 h'), 'PT2H');
	assert.equal(isoDuration('long'), undefined);
	assert.equal(isoDuration(undefined), undefined);
});

const base = { url: 'https://kevocodes.dev/talks/x', title: 'T', summary: 'S', date: new Date('2027-02-14'), lang: 'es' as const, image: 'https://kevocodes.dev/og/talks/x.png' };

test('talkNodes: an in-person talk is an Event at a Place, given by the person', () => {
	const [ev, ...rest] = talkNodes({ ...base, kind: 'talk', event: 'Conf', place: 'San Salvador', eventUrl: 'https://conf.example' });
	assert.equal(rest.length, 0);
	assert.equal(ev['@type'], 'Event');
	assert.equal(ev.startDate, '2027-02-14');
	assert.equal(ev.eventAttendanceMode, 'https://schema.org/OfflineEventAttendanceMode');
	assert.deepEqual(ev.location, { '@type': 'Place', name: 'San Salvador', address: 'San Salvador' });
	assert.deepEqual(ev.superEvent, { '@type': 'Event', name: 'Conf', url: 'https://conf.example' });
	assert.deepEqual(ev.performer, { '@id': PERSON_ID });
	assert.equal(ev.inLanguage, 'es');
});

test('talkNodes: an online talk recorded on YouTube links the Event to its VideoObject', () => {
	const [ev, video] = talkNodes({ ...base, kind: 'talk', event: 'Conf', place: 'Online', youtube: 'aqz-KE-bpKQ', duration: '32 min' });
	assert.equal(ev.eventAttendanceMode, 'https://schema.org/OnlineEventAttendanceMode');
	assert.deepEqual(ev.location, { '@type': 'VirtualLocation', url: base.url });
	assert.deepEqual(ev.recordedIn, { '@id': `${base.url}#video` });
	assert.equal(video['@type'], 'VideoObject');
	assert.equal(video.embedUrl, 'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ');
	assert.equal(video.contentUrl, 'https://www.youtube.com/watch?v=aqz-KE-bpKQ');
	assert.equal(video.thumbnailUrl, 'https://i.ytimg.com/vi/aqz-KE-bpKQ/hqdefault.jpg');
	assert.equal(video.uploadDate, '2027-02-14');
	assert.equal(video.duration, 'PT32M');
});

test('talkNodes: a video on another host is only a VideoObject with that link and the card as thumbnail', () => {
	const nodes = talkNodes({ ...base, kind: 'video', videoUrl: 'https://vimeo.com/1' });
	assert.equal(nodes.length, 1);
	assert.equal(nodes[0].contentUrl, 'https://vimeo.com/1');
	assert.equal(nodes[0].embedUrl, undefined);
	assert.equal(nodes[0].thumbnailUrl, base.image);
	assert.equal(nodes[0].duration, undefined);
});

test('renderLlms adds an about paragraph and links talks to their .md twins', () => {
	const out = renderLlms(
		'Bio.',
		[{ heading: 'English', pages: [], posts: [], talks: [{ title: 'T', description: 'about t', path: '/talks/t' }] }],
		'I build things.',
	);
	assert.equal(out, '# kevocodes\n\n> Bio.\n\nI build things.\n\n## English\n\n- [T](https://kevocodes.dev/talks/t.md): about t\n');
});

test('talkTwin: frontmatter with kind, event and recording, then the abstract', () => {
	const out = talkTwin({
		title: 'T',
		description: 'S',
		date: new Date('2027-02-14'),
		lang: 'es',
		path: '/es/talks/t',
		markdown: 'Abstract.',
		kind: 'talk',
		facts: [
			['Event', 'Conf'],
			['Place', 'San Salvador'],
			['Recording', 'https://www.youtube.com/watch?v=aqz-KE-bpKQ'],
		],
	});
	assert.equal(
		out,
		'---\ntitle: "T"\ndescription: "S"\ndate: 2027-02-14\ncanonical: https://kevocodes.dev/es/talks/t\nlanguage: es\nkind: talk\n---\n\n# T\n\n- Event: Conf\n- Place: San Salvador\n- Recording: https://www.youtube.com/watch?v=aqz-KE-bpKQ\n\nAbstract.\n',
	);
});

test('person: the real name leads, kevocodes is the alias', () => {
	const p = person('bio');
	assert.equal(p.name, 'Kevin Escobar');
	assert.equal(p.alternateName, 'kevocodes');
	assert.equal(p.jobTitle, 'Software Engineer');
	assert.equal(p['@id'], PERSON_ID);
});
