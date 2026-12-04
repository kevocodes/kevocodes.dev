import { getPosts } from '../lib/blog';
import { postSection } from '../lib/markdown';
import { twinInput } from '../lib/twins';

export async function GET() {
	const sections = (['en', 'es'] as const).flatMap(async (lang) => (await getPosts(lang)).map((p) => postSection(twinInput(lang, p))));
	const body = (await Promise.all(sections)).flat().join('\n---\n\n');
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
