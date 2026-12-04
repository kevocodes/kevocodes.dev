import type { APIRoute } from 'astro';
import { LISTMONK_LIST_EN, LISTMONK_LIST_ES, LISTMONK_URL } from 'astro:env/server';
import { createRateLimiter, handleSubscribe } from '../../lib/subscribe';

export const prerender = false;

const allow = createRateLimiter();

export const POST: APIRoute = ({ request, clientAddress }) => {
	let ip = 'unknown';
	try {
		ip = clientAddress;
	} catch {}
	return handleSubscribe(request, ip, { env: { LISTMONK_URL, LISTMONK_LIST_EN, LISTMONK_LIST_ES }, allow });
};
