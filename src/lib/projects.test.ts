import assert from 'node:assert/strict';
import { test } from 'node:test';
import { HOME_COUNT, homeProjects, projectsIn, projectTranslations } from './projects.ts';

const mk = (id: string, o: { featured?: boolean; order?: number; year?: string; draft?: boolean } = {}) => ({
	id,
	data: { title: id, featured: false, order: 0, year: '2024', draft: false, ...o },
});

test('featured first, then order desc, then year desc', () => {
	const list = [
		mk('en/old', { year: '2023' }),
		mk('en/new', { year: '2026' }),
		mk('en/ordered', { order: 5 }),
		mk('en/feat', { featured: true, order: -1 }),
		mk('en/range', { year: '2024–2025' }),
	];
	assert.deepEqual(
		projectsIn(list, 'en', false).map((p) => p.id),
		['en/feat', 'en/ordered', 'en/new', 'en/range', 'en/old'],
	);
});

test('year compares by its latest year', () => {
	const list = [mk('en/a', { year: '2022–2025' }), mk('en/b', { year: '2024' })];
	assert.equal(projectsIn(list, 'en', false)[0].id, 'en/a');
});

test('language comes from the folder; drafts only when asked', () => {
	const list = [mk('en/a'), mk('es/a'), mk('en/d', { draft: true })];
	assert.deepEqual(projectsIn(list, 'en', false).map((p) => p.id), ['en/a']);
	assert.deepEqual(projectsIn(list, 'en', true).map((p) => p.id).sort(), ['en/a', 'en/d']);
	assert.deepEqual(projectsIn(list, 'es', false).map((p) => p.id), ['es/a']);
});

test('home shows the top 4 and translations list the languages with the slug', () => {
	assert.equal(HOME_COUNT, 4);
	assert.equal(homeProjects([1, 2, 3, 4, 5]).length, 4);
	const list = [mk('en/a'), mk('es/a'), mk('en/b')];
	assert.deepEqual(projectTranslations(list, 'a', false), ['en', 'es']);
	assert.deepEqual(projectTranslations(list, 'b', false), ['en']);
});
