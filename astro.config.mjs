// @ts-check
import mdx from '@astrojs/mdx';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';
import { defineConfig, envField, fontProviders } from 'astro/config';
import { readdirSync, readFileSync } from 'node:fs';

// Talk pages render per request, so the sitemap cannot see them: list the published ones here.
const talkDir = 'src/content/talks';
const talkPages = readdirSync(talkDir)
	.filter((f) => f.endsWith('.mdx') && !/^draft:\s*true/m.test(readFileSync(`${talkDir}/${f}`, 'utf8')))
	.flatMap((f) => ['', '/es'].map((p) => `https://kevocodes.dev${p}/talks/${f.slice(0, -4)}`));

export default defineConfig({
	// The home is the about page now; keep old links working.
	redirects: { '/about': '/', '/es/about': '/es' },
	site: 'https://kevocodes.dev',
	// Static by default; /api/subscribe, the newsletter, talks and 404 pages opt out with `prerender = false`.
	adapter: node({ mode: 'standalone' }),
	env: {
		schema: {
			LISTMONK_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
			LISTMONK_LIST_EN: envField.string({ context: 'server', access: 'secret', optional: true }),
			// Public by design: they end up in the page HTML. Unset = no tracker (dev, CI).
			PUBLIC_UMAMI_URL: envField.string({ context: 'client', access: 'public', optional: true }),
			PUBLIC_UMAMI_WEBSITE_ID: envField.string({ context: 'client', access: 'public', optional: true }),
			LISTMONK_LIST_ES: envField.string({ context: 'server', access: 'secret', optional: true }),
		},
	},
	trailingSlash: 'never',
	i18n: {
		defaultLocale: 'en',
		locales: ['en', 'es'],
		routing: { prefixDefaultLocale: false },
	},
	markdown: {
		shikiConfig: {
			themes: { light: 'github-light', dark: 'github-dark' },
			defaultColor: false,
			transformers: [
				{
					// Wrap every block so a filename label and a copy button can sit above the <pre>.
					root(root) {
						const i = root.children.findIndex((n) => n.type === 'element' && n.tagName === 'pre');
						if (i < 0) return;
						const title = this.options.meta?.__raw?.match(/title="([^"]+)"/)?.[1];
						/** @type {any[]} */
						const caption = title
							? [{ type: 'element', tagName: 'div', properties: { class: 'code-title' }, children: [{ type: 'text', value: title }] }]
							: [];
						root.children[i] = /** @type {any} */ ({
							type: 'element',
							tagName: 'div',
							properties: { class: 'code-block' },
							children: [...caption, root.children[i]],
						});
					},
				},
			],
		},
	},
	integrations: [
		mdx(),
		sitemap({
			// The post-confirmation landing and the dev-only previews are not pages to rank.
			filter: (page) => !page.includes('/newsletter/confirmed') && !page.includes('/preview/'),
			customPages: talkPages,
			i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } },
		}),
	],
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: 'Sora',
			cssVariable: '--font-sora',
			weights: [400, 600, 700],
			subsets: ['latin', 'latin-ext'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
		{
			provider: fontProviders.fontsource(),
			name: 'JetBrains Mono',
			cssVariable: '--font-jetbrains',
			weights: [400],
			subsets: ['latin', 'latin-ext'],
			fallbacks: ['ui-monospace', 'monospace'],
		},
	],
});
