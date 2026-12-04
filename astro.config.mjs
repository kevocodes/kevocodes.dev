// @ts-check
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
	site: 'https://kevocodes.dev',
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
