import type { APIRoute } from 'astro';
import { getPosts, slugOf } from '../../../lib/blog';
import { ogImage } from '../../../lib/og';

export async function getStaticPaths() {
	const out = [];
	for (const lang of ['en', 'es'] as const) {
		for (const p of await getPosts(lang)) out.push({ params: { lang, slug: slugOf(p.id) }, props: { title: p.data.title } });
	}
	return out;
}

export const GET: APIRoute = async ({ props }) =>
	new Response(await ogImage(props.title), { headers: { 'Content-Type': 'image/png' } });
