// Pure helpers for talks and videos; the content access lives in talks-entries.ts.

export interface TimedLike {
	id: string;
	data: { date: Date; draft: boolean };
}

const DAY = 864e5;

/** Upcoming (from today on, soonest first) and past (newest first). Drafts only when includeDrafts. */
export function timeline<T extends TimedLike>(entries: T[], now: Date, includeDrafts: boolean) {
	const today = Math.floor(now.getTime() / DAY) * DAY;
	const live = entries.filter((e) => includeDrafts || !e.data.draft);
	return {
		upcoming: live.filter((e) => e.data.date.getTime() >= today).sort((a, b) => a.data.date.getTime() - b.data.date.getTime()),
		past: live.filter((e) => e.data.date.getTime() < today).sort((a, b) => b.data.date.getTime() - a.data.date.getTime()),
	};
}

/** Groups a newest-first list by UTC year, keeping its order. */
export function byYear<T extends TimedLike>(sorted: T[]): [number, T[]][] {
	const groups = new Map<number, T[]>();
	for (const e of sorted) {
		const y = e.data.date.getUTCFullYear();
		groups.set(y, [...(groups.get(y) ?? []), e]);
	}
	return [...groups];
}

export type Recording = { type: 'youtube'; id: string } | { type: 'link'; url: string } | null;

/** The recording to show: a YouTube embed, a link to another host, or none. */
export function recordingOf(d: { youtube?: string; videoUrl?: string }): Recording {
	if (d.youtube) return { type: 'youtube', id: d.youtube };
	if (d.videoUrl) return { type: 'link', url: d.videoUrl };
	return null;
}
