import { localizePath, type Lang } from '../i18n/ui.ts';

export type Status = 'pending' | 'exists' | 'invalid' | 'error';

export interface Env {
	LISTMONK_URL?: string;
	LISTMONK_LIST_EN?: string;
	LISTMONK_LIST_ES?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function createRateLimiter(max = 5, windowMs = 10 * 60_000, now: () => number = Date.now) {
	// ponytail: in-memory and per process; resets on restart and is not shared across replicas. Move to Redis or the proxy if the site ever scales out.
	const hits = new Map<string, number[]>();
	return (key: string): boolean => {
		const t = now();
		const recent = (hits.get(key) ?? []).filter((h) => t - h < windowMs);
		if (recent.length >= max) {
			hits.set(key, recent);
			return false;
		}
		recent.push(t);
		hits.set(key, recent);
		if (hits.size > 10_000) for (const [k, v] of hits) if (v.every((h) => t - h >= windowMs)) hits.delete(k);
		return true;
	};
}

/** Listmonk's public API answers 200 {data:{has_optin}}: true means a confirmation email was sent; false means nothing to confirm (already subscribed). */
async function callListmonk(email: string, listUuid: string, base: string, fetchImpl: typeof fetch): Promise<Status> {
	try {
		const res = await fetchImpl(`${base.replace(/\/+$/, '')}/api/public/subscription`, {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({ email, list_uuids: [listUuid] }),
			signal: AbortSignal.timeout(8000),
		});
		if (res.status === 400) return 'invalid';
		if (!res.ok) return 'error';
		const body = (await res.json()) as { data?: { has_optin?: boolean } | boolean };
		if (typeof body.data === 'object' && body.data?.has_optin === false) return 'exists';
		return 'pending';
	} catch {
		return 'error';
	}
}

export interface Deps {
	env: Env;
	fetch?: typeof fetch;
	/** Returns false when the key is over its limit. */
	allow?: (key: string) => boolean;
}

/** Validates the form and subscribes. Never throws; always yields a status and the language to redirect to. */
export async function subscribe(form: FormData, ip: string, { env, fetch: fetchImpl = fetch, allow = () => true }: Deps): Promise<{ status: Status; lang: Lang }> {
	const rawLang = String(form.get('lang') ?? '');
	const lang: Lang = rawLang === 'es' ? 'es' : 'en';
	// Honeypot: a human never sees this field. Answer like a success so bots learn nothing.
	if (String(form.get('website') ?? '') !== '') return { status: 'pending', lang };
	const email = String(form.get('email') ?? '').trim();
	if ((rawLang !== 'en' && rawLang !== 'es') || email.length > 254 || !EMAIL.test(email)) return { status: 'invalid', lang };
	if (!allow(ip)) return { status: 'error', lang };
	const list = lang === 'es' ? env.LISTMONK_LIST_ES : env.LISTMONK_LIST_EN;
	if (!env.LISTMONK_URL || !list) return { status: 'error', lang };
	return { status: await callListmonk(email, list, env.LISTMONK_URL, fetchImpl), lang };
}

export function redirectTarget(lang: Lang, status: Status): string {
	return `${localizePath('/newsletter', lang)}?status=${status}#subscribe`;
}

export function statusFromQuery(value: string | null): Status | null {
	return value === 'pending' || value === 'exists' || value === 'invalid' || value === 'error' ? value : null;
}

/** The whole endpoint minus Astro: JSON for the enhanced form, otherwise a 303 back to the newsletter page. */
export async function handleSubscribe(request: Request, ip: string, deps: Deps): Promise<Response> {
	let form: FormData;
	try {
		form = await request.formData();
	} catch {
		return redirect('en', 'invalid');
	}
	const { status, lang } = await subscribe(form, ip, deps);
	if (request.headers.get('accept')?.includes('application/json')) return Response.json({ status }, { headers: { 'cache-control': 'no-store' } });
	return redirect(lang, status);
}

function redirect(lang: Lang, status: Status): Response {
	return new Response(null, { status: 303, headers: { location: redirectTarget(lang, status) } });
}
