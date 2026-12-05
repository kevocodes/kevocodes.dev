import { getTalks } from '../../../lib/talks-entries';
import { talkTwin } from '../../../lib/markdown';
import { talkTwinInput } from '../../../lib/twins';

// The Markdown twin of a talk or video, for agents. Static: it only changes on deploy.
export async function getStaticPaths() {
	return (await getTalks()).map((e) => ({ params: { slug: e.id }, props: { entry: e } }));
}

export function GET({ props }: { props: { entry: Awaited<ReturnType<typeof getTalks>>[number] } }) {
	return new Response(talkTwin(talkTwinInput('es', props.entry)), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
