import { getPosts } from '../lib/blog';
import { aboutMarkdown } from '../lib/about';
import { postSection, talkSection } from '../lib/markdown';
import { getTalks } from '../lib/talks-entries';
import { talkTwinInput, twinInput } from '../lib/twins';

// Everything an agent needs in one file: who, then every talk and video, then every post.
export async function GET() {
	const posts = (await Promise.all((['en', 'es'] as const).map(async (lang) => (await getPosts(lang)).map((p) => postSection(twinInput(lang, p)))))).flat();
	const talks = (await getTalks()).map((e) => talkSection(talkTwinInput('en', e)));
	const body = [`# kevocodes\n\n${aboutMarkdown()}\n`, ...talks, ...posts].join('\n---\n\n');
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
