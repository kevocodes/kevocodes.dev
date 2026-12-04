import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import type { Lang } from '../i18n/ui';
import { t } from '../i18n/ui';
import { getPosts, postHref, slugOf } from './blog';

export async function feed(lang: Lang, context: APIContext) {
	const posts = await getPosts(lang);
	return rss({
		title: 'kevocodes',
		description: t(lang, 'blog.description'),
		site: context.site!,
		// Browsers no longer run XSLT, so the raw feed gets a plain CSS stylesheet; people land on /rss instead.
		stylesheet: lang === 'es' ? '/rss-es.css' : '/rss.css',
		customData: `<language>${lang}</language>`,
		items: posts.map((p) => ({
			title: p.data.title,
			description: p.data.description,
			pubDate: p.data.pubDate,
			link: postHref(lang, slugOf(p.id)),
			categories: p.data.tags,
		})),
	});
}
