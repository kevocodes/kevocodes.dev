import type { Lang } from '../i18n/ui';

const SITE = 'https://kevocodes.dev';

/** Plain Markdown from MDX: drops import/export lines, renders <Callout> as a blockquote. */
export function mdxToMarkdown(body: string, labels: { note: string; warning: string }): string {
	return body
		.replace(/^(import|export)\s.*\n?/gm, '')
		.replace(/<Callout(?:\s+type="(note|warning)")?\s*>([\s\S]*?)<\/Callout>/g, (_, type = 'note', inner: string) => {
			const text = `**${labels[type as 'note' | 'warning']}:** ${inner.trim()}`;
			return text.split('\n').map((l) => `> ${l}`.trimEnd()).join('\n');
		})
		.replace(/\n{3,}/g, '\n\n')
		.trim();
}

export interface TwinInput {
	title: string;
	description: string;
	date: Date;
	lang: Lang;
	/** Canonical path, e.g. /es/blog/x */
	path: string;
	markdown: string;
}

const q = (s: string) => JSON.stringify(s);

/** Standalone Markdown document with a frontmatter header. */
export const postTwin = (p: TwinInput): string =>
	`---\ntitle: ${q(p.title)}\ndescription: ${q(p.description)}\ndate: ${p.date.toISOString().slice(0, 10)}\ncanonical: ${SITE}${p.path}\nlanguage: ${p.lang}\n---\n\n# ${p.title}\n\n${p.markdown}\n`;

/** Same, without frontmatter, for concatenation in llms-full.txt. */
export const postSection = (p: TwinInput): string =>
	`# ${p.title}\n\nURL: ${SITE}${p.path}\nLanguage: ${p.lang}\nDate: ${p.date.toISOString().slice(0, 10)}\n\n${p.markdown}\n`;
