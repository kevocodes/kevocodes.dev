import { getPosts, slugOf } from '../../../lib/blog';
import { postTwin } from '../../../lib/markdown';
import { twinInput } from '../../../lib/twins';

export async function getStaticPaths() {
	return (await getPosts('es')).map((p) => ({ params: { slug: slugOf(p.id) } }));
}

export async function GET({ params }: { params: { slug: string } }) {
	const post = (await getPosts('es')).find((p) => slugOf(p.id) === params.slug)!;
	return new Response(postTwin(twinInput('es', post)), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
