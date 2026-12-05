import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/ui';
import { timeline } from './talks';

export { byYear, recordingOf } from './talks';

// Drafts render in dev only.
const drafts = !import.meta.env.PROD;

export const getTalks = async () => getCollection('talks', (e) => drafts || !e.data.draft);

export const getTimeline = async () => timeline(await getTalks(), new Date(), drafts);

export const talkHref = (lang: Lang, slug: string) => (lang === 'es' ? `/es/talks/${slug}` : `/talks/${slug}`);
