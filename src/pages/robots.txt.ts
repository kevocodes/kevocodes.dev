const agents = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended'];

export function GET({ site }: { site?: URL }) {
	const body = [
		'User-agent: *',
		'Allow: /',
		'',
		...agents.flatMap((a) => [`User-agent: ${a}`, 'Allow: /', '']),
		`Sitemap: ${new URL('/sitemap-index.xml', site)}`,
		'',
	].join('\n');
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
