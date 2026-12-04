import type { Lang } from '../i18n/ui';

export interface Talk {
	title: string;
	event: string;
	/** ISO date, e.g. "2026-05-14". */
	date: string;
	lang: Lang;
	slidesUrl?: string;
	videoUrl?: string;
}

// Fill in when the details exist: never invent entries.
export const talks: Talk[] = [];
