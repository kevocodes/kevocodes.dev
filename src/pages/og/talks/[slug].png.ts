import type { APIRoute } from 'astro';
import { t } from '../../../i18n/ui';
import { ogImage } from '../../../lib/og';
import { getTalks } from '../../../lib/talks-entries';

// One card per talk or video, in the language it is given in: title, then kind · date · event.
export async function getStaticPaths() {
	return (await getTalks()).map((e) => {
		const d = e.data;
		const date = new Intl.DateTimeFormat(d.lang, { dateStyle: 'medium', timeZone: 'UTC' }).format(d.date);
		const kind = t(d.lang, d.kind === 'talk' ? 'talks.kind.talk' : 'talks.kind.video');
		return { params: { slug: e.id }, props: { title: d.title, kicker: [kind, date, d.event].filter(Boolean).join(' · ') } };
	});
}

export const GET: APIRoute = async ({ props }) =>
	new Response(await ogImage(props.title, props.kicker), { headers: { 'Content-Type': 'image/png' } });
