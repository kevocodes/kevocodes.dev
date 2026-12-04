import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createRateLimiter, handleSubscribe, redirectTarget, statusFromQuery, subscribe } from './subscribe.ts';

const env = { LISTMONK_URL: 'http://lm.test/', LISTMONK_LIST_EN: 'uuid-en', LISTMONK_LIST_ES: 'uuid-es' };
const form = (o: Record<string, string>) => Object.entries(o).reduce((f, [k, v]) => (f.set(k, v), f), new FormData());

function mockFetch(res: () => Response | Promise<Response>) {
	const calls: { url: string; init: RequestInit }[] = [];
	const fn = (async (url: string, init: RequestInit) => {
		calls.push({ url, init });
		return res();
	}) as unknown as typeof fetch;
	return { fn, calls };
}
const ok = (data: unknown) => () => Response.json({ data });

test('posts the right list and payload to Listmonk, per language', async () => {
	const { fn, calls } = mockFetch(ok({ has_optin: true }));
	const en = await subscribe(form({ email: ' Ada@Example.com ', lang: 'en' }), '1.1.1.1', { env, fetch: fn });
	const es = await subscribe(form({ email: 'a@b.co', lang: 'es' }), '1.1.1.1', { env, fetch: fn });
	assert.deepEqual(en, { status: 'pending', lang: 'en' });
	assert.deepEqual(es, { status: 'pending', lang: 'es' });
	assert.equal(calls[0].url, 'http://lm.test/api/public/subscription');
	assert.equal(calls[0].init.method, 'POST');
	assert.deepEqual(JSON.parse(calls[0].init.body as string), { email: 'Ada@Example.com', list_uuids: ['uuid-en'] });
	assert.deepEqual(JSON.parse(calls[1].init.body as string), { email: 'a@b.co', list_uuids: ['uuid-es'] });
});

test('has_optin false means already subscribed', async () => {
	const { fn } = mockFetch(ok({ has_optin: false }));
	assert.equal((await subscribe(form({ email: 'a@b.co', lang: 'en' }), 'ip', { env, fetch: fn })).status, 'exists');
});

test('invalid email, unknown language and oversized input never reach Listmonk', async () => {
	const { fn, calls } = mockFetch(ok({ has_optin: true }));
	for (const f of [{ email: 'nope', lang: 'en' }, { email: '', lang: 'en' }, { email: 'a@b.co', lang: 'fr' }, { email: 'a@b.co' } as Record<string, string>, { email: `${'a'.repeat(250)}@b.co`, lang: 'en' }]) {
		assert.equal((await subscribe(form(f), 'ip', { env, fetch: fn })).status, 'invalid');
	}
	assert.equal(calls.length, 0);
});

test('filled honeypot looks like a success and sends nothing', async () => {
	const { fn, calls } = mockFetch(ok({ has_optin: true }));
	assert.deepEqual(await subscribe(form({ email: 'a@b.co', lang: 'es', website: 'http://spam' }), 'ip', { env, fetch: fn }), { status: 'pending', lang: 'es' });
	assert.equal(calls.length, 0);
});

test('Listmonk 400 is invalid; 5xx, network failure and missing config are error', async () => {
	const f = form({ email: 'a@b.co', lang: 'en' });
	assert.equal((await subscribe(f, 'ip', { env, fetch: mockFetch(() => Response.json({ message: 'Invalid email.' }, { status: 400 })).fn })).status, 'invalid');
	assert.equal((await subscribe(f, 'ip', { env, fetch: mockFetch(() => new Response('x', { status: 502 })).fn })).status, 'error');
	assert.equal((await subscribe(f, 'ip', { env, fetch: mockFetch(() => Promise.reject(new Error('down'))).fn })).status, 'error');
	assert.equal((await subscribe(f, 'ip', { env: { ...env, LISTMONK_LIST_EN: undefined } })).status, 'error');
	assert.equal((await subscribe(f, 'ip', { env: {} })).status, 'error');
});

test('rate limiter allows 5 per window per key, then recovers', () => {
	let t = 0;
	const allow = createRateLimiter(5, 1000, () => t);
	assert.deepEqual([1, 2, 3, 4, 5, 6].map(() => allow('a')), [true, true, true, true, true, false]);
	assert.equal(allow('b'), true);
	t = 1001;
	assert.equal(allow('a'), true);
});

test('a limited request is an error and does not call Listmonk', async () => {
	const { fn, calls } = mockFetch(ok({ has_optin: true }));
	const r = await subscribe(form({ email: 'a@b.co', lang: 'en' }), 'ip', { env, fetch: fn, allow: () => false });
	assert.equal(r.status, 'error');
	assert.equal(calls.length, 0);
});

test('redirect targets the newsletter page of the submitted language', () => {
	assert.equal(redirectTarget('en', 'pending'), '/newsletter?status=pending#subscribe');
	assert.equal(redirectTarget('es', 'exists'), '/es/newsletter?status=exists#subscribe');
});

test('statusFromQuery only accepts known statuses', () => {
	assert.equal(statusFromQuery('pending'), 'pending');
	assert.equal(statusFromQuery('<script>'), null);
	assert.equal(statusFromQuery(null), null);
});

const post = (o: Record<string, string>, accept?: string) => new Request('http://site.test/api/subscribe', { method: 'POST', body: new URLSearchParams(o), headers: accept ? { accept } : {} });

test('plain form POST gets a 303 to the newsletter page with the status', async () => {
	const { fn, calls } = mockFetch(ok({ has_optin: true }));
	const res = await handleSubscribe(post({ email: 'a@b.co', lang: 'es' }), 'ip', { env, fetch: fn });
	assert.equal(res.status, 303);
	assert.equal(res.headers.get('location'), '/es/newsletter?status=pending#subscribe');
	assert.equal(calls.length, 1);
	const bad = await handleSubscribe(post({ email: 'x', lang: 'en' }), 'ip', { env, fetch: fn });
	assert.equal(bad.headers.get('location'), '/newsletter?status=invalid#subscribe');
});

test('fetch with Accept: application/json gets the status as JSON, no redirect', async () => {
	const { fn } = mockFetch(ok({ has_optin: false }));
	const res = await handleSubscribe(post({ email: 'a@b.co', lang: 'en' }, 'application/json'), 'ip', { env, fetch: fn });
	assert.equal(res.status, 200);
	assert.deepEqual(await res.json(), { status: 'exists' });
});

test('an unreadable body redirects as invalid', async () => {
	const res = await handleSubscribe(new Request('http://site.test/api/subscribe', { method: 'POST', body: '{', headers: { 'content-type': 'application/json' } }), 'ip', { env });
	assert.equal(res.status, 303);
	assert.equal(res.headers.get('location'), '/newsletter?status=invalid#subscribe');
});
