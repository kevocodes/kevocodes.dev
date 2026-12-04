export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const ui = {
	en: {
		'site.description': 'Software engineer · AI Agents, LLMs and RAG',
		'nav.home': 'Home',
		'nav.blog': 'Blog',
		'nav.about': 'About',
		'nav.talks': 'Talks',
		'nav.newsletter': 'Newsletter',
		'lang.switch': 'Leer en español',
		'skip': 'Skip to content',
		'notfound.title': 'Page not found',
		'notfound.body': 'This page does not exist, or it moved.',
		'notfound.home': 'Go to the home page',
	},
	es: {
		'site.description': 'Software engineer · AI Agents, LLMs y RAG',
		'nav.home': 'Inicio',
		'nav.blog': 'Blog',
		'nav.about': 'Sobre mí',
		'nav.talks': 'Charlas',
		'nav.newsletter': 'Newsletter',
		'lang.switch': 'Read in English',
		'skip': 'Saltar al contenido',
		'notfound.title': 'Página no encontrada',
		'notfound.body': 'Esta página no existe, o se movió.',
		'notfound.home': 'Ir al inicio',
	},
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)['en'];

export function t(lang: Lang, key: UiKey): string {
	return ui[lang][key];
}

export function langFromUrl(url: URL): Lang {
	const [, first] = url.pathname.split('/');
	return first === 'es' ? 'es' : defaultLang;
}

/** Path without the locale prefix: "/es/blog/x" -> "/blog/x". */
export function stripLang(pathname: string): string {
	const stripped = pathname.replace(/^\/es(?=\/|$)/, '');
	return stripped === '' ? '/' : stripped;
}

/** Same page in another language. Slugs are shared across languages. */
export function localizePath(pathname: string, lang: Lang): string {
	const base = stripLang(pathname);
	if (lang === defaultLang) return base;
	return base === '/' ? '/es' : `/es${base}`;
}
