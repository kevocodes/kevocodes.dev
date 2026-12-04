import { getPosts, postHref, slugOf } from '../lib/blog';
import { localizePath, t } from '../i18n/ui';
import { renderLlms } from '../lib/llms';

const names = { en: 'English', es: 'Español' } as const;

export async function GET() {
	const summary = `${t('en', 'site.description')}\nWriting about building software products end to end, AI included, and making them hold up in production. Every post is available as Markdown.`;
	const sections = await Promise.all(
		(['en', 'es'] as const).map(async (lang) => ({
			heading: names[lang],
			pages: [
				{ title: t(lang, 'nav.home'), path: localizePath('/', lang) },
				{ title: t(lang, 'nav.blog'), path: localizePath('/blog', lang) },
				{ title: t(lang, 'projects.title'), path: localizePath('/projects', lang) },
				{ title: t(lang, 'nav.talks'), path: localizePath('/talks', lang) },
				{ title: 'RSS', path: localizePath('/rss.xml', lang) },
			],
			posts: (await getPosts(lang)).map((p) => ({ title: p.data.title, description: p.data.description, path: postHref(lang, slugOf(p.id)) })),
		})),
	);
	const out = renderLlms(summary, sections) + '\n## Optional\n\n- [Full content of every post](https://kevocodes.dev/llms-full.txt)\n';
	return new Response(out, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
