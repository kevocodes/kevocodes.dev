import assert from 'node:assert/strict';
import { test } from 'node:test';
import { byYear, recordingOf, timeline } from './talks.ts';

const mk = (id: string, date: string, draft = false) => ({ id, data: { date: new Date(date), draft } });
const now = new Date('2026-12-04T15:00:00Z');
const past1 = mk('a', '2026-03-10');
const past2 = mk('b', '2025-11-02');
const past3 = mk('c', '2026-09-01');
const today = mk('d', '2026-12-04');
const soon = mk('e', '2027-01-20');
const later = mk('f', '2027-05-01');
const draft = mk('g', '2026-06-01', true);
const all = [past1, later, past2, draft, soon, past3, today];

test('timeline: upcoming soonest first, past newest first, today still upcoming', () => {
	const { upcoming, past } = timeline(all, now, false);
	assert.deepEqual(upcoming.map((e) => e.id), ['d', 'e', 'f']);
	assert.deepEqual(past.map((e) => e.id), ['c', 'a', 'b']);
});

test('timeline: drafts only when included', () => {
	assert.ok(!timeline(all, now, false).past.some((e) => e.id === 'g'));
	assert.deepEqual(timeline(all, now, true).past.map((e) => e.id), ['c', 'g', 'a', 'b']);
});

test('byYear: groups keep order, newest year first', () => {
	const { past } = timeline(all, now, false);
	assert.deepEqual(
		byYear(past).map(([y, items]) => [y, items.map((e) => e.id)]),
		[
			[2026, ['c', 'a']],
			[2025, ['b']],
		],
	);
});

test('recordingOf: YouTube id, other link, or none', () => {
	assert.deepEqual(recordingOf({ youtube: 'abc123' }), { type: 'youtube', id: 'abc123' });
	assert.deepEqual(recordingOf({ videoUrl: 'https://vimeo.com/1' }), { type: 'link', url: 'https://vimeo.com/1' });
	assert.deepEqual(recordingOf({ youtube: 'abc123', videoUrl: 'https://vimeo.com/1' }), { type: 'youtube', id: 'abc123' });
	assert.equal(recordingOf({}), null);
});
