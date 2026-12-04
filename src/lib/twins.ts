import type { Lang } from '../i18n/ui';
import { t } from '../i18n/ui';
import { getPosts, postHref, slugOf } from './blog';
import { mdxToMarkdown, type TwinInput } from './markdown';

type Post = Awaited<ReturnType<typeof getPosts>>[number];

export const twinInput = (lang: Lang, p: Post): TwinInput => ({
	title: p.data.title,
	description: p.data.description,
	date: p.data.pubDate,
	lang,
	path: postHref(lang, slugOf(p.id)),
	markdown: mdxToMarkdown(p.body ?? '', { note: t(lang, 'callout.note'), warning: t(lang, 'callout.warning') }),
});
