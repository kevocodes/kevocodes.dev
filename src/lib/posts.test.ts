import assert from 'node:assert/strict';
import { test } from 'node:test';
import { langOf, neighbors, postsIn, readingMinutes, slugOf, tagsOf, translationsOf } from './posts.ts';

const mk = (id: string, date: string, draft = false, tags: string[] = []) => ({
	id,
	data: { title: id, pubDate: new Date(date), tags, draft },
});
const a = mk('en/a', '2026-01-01');
const b = mk('en/b', '2026-03-01', false, ['rag', 'evals']);
const c = mk('en/c', '2026-02-01', true, ['rag']);
const aEs = mk('es/a', '2026-01-02');
const all = [a, b, c, aEs];

test('lang and slug come from the id', () => {
	assert.equal(langOf('es/hello'), 'es');
	assert.equal(langOf('en/hello'), 'en');
	assert.equal(slugOf('es/hello'), 'hello');
});

test('readingMinutes: 230 wpm, rounded up, minimum 1, ignores imports and tags', () => {
	const words = (n: number) => Array(n).fill('word').join(' ');
	assert.equal(readingMinutes(''), 1);
	assert.equal(readingMinutes(words(230)), 1);
	assert.equal(readingMinutes(words(231)), 2);
	assert.equal(readingMinutes(`import X from './x';\n<Callout type="note">\n${words(460)}\n</Callout>`), 2);
});

test('postsIn filters by language, sorts newest first, and hides drafts unless asked', () => {
	assert.deepEqual(postsIn(all, 'en', false).map((p) => p.id), ['en/b', 'en/a']);
	assert.deepEqual(postsIn(all, 'en', true).map((p) => p.id), ['en/b', 'en/c', 'en/a']);
	assert.deepEqual(postsIn(all, 'es', false).map((p) => p.id), ['es/a']);
});

test('neighbors returns newer and older in the same list', () => {
	const list = postsIn(all, 'en', true);
	assert.equal(neighbors(list, 'c').newer?.id, 'en/b');
	assert.equal(neighbors(list, 'c').older?.id, 'en/a');
	assert.equal(neighbors(list, 'b').newer, undefined);
	assert.equal(neighbors(list, 'a').older, undefined);
	assert.deepEqual(neighbors(list, 'nope'), {});
});

test('translationsOf lists the languages a slug exists in', () => {
	assert.deepEqual(translationsOf(all, 'a', false), ['en', 'es']);
	assert.deepEqual(translationsOf(all, 'b', false), ['en']);
	assert.deepEqual(translationsOf(all, 'c', false), []);
	assert.deepEqual(translationsOf(all, 'c', true), ['en']);
});

test('tagsOf returns distinct tags alphabetically', () => {
	assert.deepEqual(tagsOf(postsIn(all, 'en', true)), ['evals', 'rag']);
});
