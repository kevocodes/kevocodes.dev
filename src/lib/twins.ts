import type { Lang } from '../i18n/ui';
import { t } from '../i18n/ui';
import { getPosts, postHref, slugOf } from './blog';
import type { CollectionEntry } from 'astro:content';
import { mdxToMarkdown, type TalkTwinInput, type TwinInput } from './markdown';
import { talkHref } from './talks-entries';

type Post = Awaited<ReturnType<typeof getPosts>>[number];

export const twinInput = (lang: Lang, p: Post): TwinInput => ({
	title: p.data.title,
	description: p.data.description,
	date: p.data.pubDate,
	lang,
	path: postHref(lang, slugOf(p.id)),
	markdown: mdxToMarkdown(p.body ?? '', { note: t(lang, 'callout.note'), warning: t(lang, 'callout.warning') }),
});

/** A talk or video as twin input: facts (event, place, recording, slides...) labelled in `lang`. */
export const talkTwinInput = (lang: Lang, e: CollectionEntry<'talks'>): TalkTwinInput => {
	const d = e.data;
	const recording = d.youtube ? `https://www.youtube.com/watch?v=${d.youtube}` : d.videoUrl;
	const facts = (
		[
			[t(lang, 'talks.fact.event'), d.event],
			[t(lang, 'talks.fact.place'), d.place],
			[t(lang, 'talks.fact.recording'), recording],
			[t(lang, 'talks.fact.duration'), d.duration],
			[t(lang, 'talks.slides'), d.slidesUrl],
			[t(lang, 'talks.code'), d.repoUrl],
			[t(lang, 'talks.event'), d.eventUrl],
			[t(lang, 'talks.post'), d.post ? `https://kevocodes.dev${postHref(lang, d.post)}` : undefined],
		] as [string, string | undefined][]
	).filter((f): f is [string, string] => !!f[1]);
	return {
		title: d.title,
		description: d.summary,
		date: d.date,
		lang: d.lang,
		path: talkHref(lang, e.id),
		markdown: mdxToMarkdown(e.body ?? '', { note: t(lang, 'callout.note'), warning: t(lang, 'callout.warning') }),
		kind: d.kind,
		facts,
	};
};
