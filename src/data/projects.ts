import type { Lang } from '../i18n/ui';

export interface Project {
	slug: string;
	name: string;
	summary: Record<Lang, string>;
	stack: string[];
	year: string;
	/** The card links to `live` when present, otherwise to `repo`. */
	links: { live?: string; repo?: string };
}

/** Published projects. Empty on purpose until the owner picks them; the home hides the section while empty. */
export const projects: Project[] = [];
