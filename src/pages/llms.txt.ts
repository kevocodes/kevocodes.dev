import { getPosts, postHref, slugOf } from '../lib/blog';
import { localizePath, t } from '../i18n/ui';
import { aboutMarkdown } from '../lib/about';
import { renderLlms } from '../lib/llms';
import { getTalks, talkHref } from '../lib/talks-entries';

const names = { en: 'English', es: 'Español' } as const;

export async function GET() {
	const summary = `${t('en', 'site.description')}\nWriting and speaking about building software products end to end, AI included, and making them hold up in production.`;
	const talks = await getTalks();
	const sections = await Promise.all(
		(['en', 'es'] as const).map(async (lang) => ({
			heading: names[lang],
			pages: [
				{ title: t(lang, 'nav.home'), path: localizePath('/', lang) },
				{ title: t(lang, 'nav.blog'), path: localizePath('/blog', lang) },
				{ title: t(lang, 'talks.title'), path: localizePath('/talks', lang) },
				{ title: t(lang, 'projects.title'), path: localizePath('/projects', lang) },
				{ title: t(lang, 'nav.newsletter'), path: localizePath('/newsletter', lang) },
				{ title: 'RSS', path: localizePath('/rss.xml', lang) },
			],
			posts: (await getPosts(lang)).map((p) => ({ title: p.data.title, description: p.data.description, path: postHref(lang, slugOf(p.id)) })),
			talks: talks.map((e) => ({ title: e.data.title, description: e.data.summary, path: talkHref(lang, e.id) })),
		})),
	);
	const optional = [
		'- [Full content of every post, talk and video](https://kevocodes.dev/llms-full.txt)',
		'- [CV, English (PDF)](https://kevocodes.dev/cv/kevin-escobar-cv-en.pdf)',
		'- [CV, Español (PDF)](https://kevocodes.dev/cv/kevin-escobar-cv-es.pdf)',
	].join('\n');
	const out = renderLlms(summary, sections, aboutMarkdown()) + `\n## Optional\n\n${optional}\n`;
	return new Response(out, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
