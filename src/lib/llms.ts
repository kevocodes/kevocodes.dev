const SITE = 'https://kevocodes.dev';

export interface LlmsPost {
	title: string;
	description: string;
	/** Post path without .md, e.g. /blog/x */
	path: string;
}

export interface LlmsSection {
	heading: string;
	pages: { title: string; path: string }[];
	posts: LlmsPost[];
	/** Talks and videos, linked to their .md twins like posts. */
	talks?: LlmsPost[];
}

/** llmstxt.org format: H1, blockquote summary, optional details, then H2 sections of links. */
export function renderLlms(summary: string, sections: LlmsSection[], details?: string): string {
	const out = [`# kevocodes`, '', ...summary.split('\n').map((l) => `> ${l}`)];
	if (details) out.push('', details);
	for (const s of sections) {
		out.push('', `## ${s.heading}`, '');
		for (const p of s.pages) out.push(`- [${p.title}](${SITE}${p.path})`);
		for (const p of [...s.posts, ...(s.talks ?? [])]) out.push(`- [${p.title}](${SITE}${p.path}.md): ${p.description}`);
	}
	return out.join('\n') + '\n';
}
