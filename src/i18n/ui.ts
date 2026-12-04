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
		'nav.label': 'Main',
		'theme.toggle': 'Dark mode',
		'footer.newsletter': 'Newsletter',
		'footer.rss': 'RSS',
		'home.intro': 'I like the part of software most people skip: taking something that works in a demo and making it hold up in production. Lately that means AI agents, RAG and all the plumbing around them. When something finally clicks, I like explaining it to others.',
		'home.latest': 'Latest posts',
		'home.empty': 'No posts yet. The first ones are coming.',
		'home.allPosts': 'All posts',
		'about.title': 'About',
		'about.description': 'What I do, what I am working on now, and how to reach me.',
		'about.do': 'What I do',
		'about.now': 'Right now',
		'about.now.1': 'Building AI agents with LangGraph and MCP',
		'about.now.2': 'Evaluating LLMs and tracing them with Langfuse',
		'about.now.3': 'Serving open models with vLLM',
		'about.now.4': 'Shipping full stack apps with TypeScript and Python',
		'about.ask': 'Ask me about',
		'about.ask.1': 'CI/CD pipelines',
		'about.ask.2': 'RAG that actually retrieves the right thing',
		'about.ask.3': 'Turning a messy business process into software',
		'about.stack': 'Stack',
		'about.contact': 'Contact',
		'talks.title': 'Talks',
		'talks.description': 'Talks I have given, with slides and video when they exist.',
		'talks.empty': 'No talks listed yet. They will show up here with slides and video.',
		'talks.slides': 'Slides',
		'talks.video': 'Video',
		'blog.title': 'Blog',
		'blog.description': 'Notes on taking AI agents, LLMs and RAG from demo to production.',
		'blog.all': 'All',
		'blog.tags': 'Tags',
		'blog.rss': 'RSS feed',
		'blog.empty': 'No posts yet. The first ones are coming.',
		'blog.tagTitle': 'Posts tagged {tag}',
		'blog.search': 'Search posts',
		'post.readingTime': '{n} min read',
		'post.updated': 'Updated',
		'post.toc': 'On this page',
		'post.prev': 'Previous post',
		'post.next': 'Next post',
		'post.copy': 'Copy',
		'post.copied': 'Copied',
		'post.markdown': 'Read as Markdown',
		'callout.note': 'Note',
		'callout.warning': 'Warning',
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
		'nav.label': 'Principal',
		'theme.toggle': 'Modo oscuro',
		'footer.newsletter': 'Newsletter',
		'footer.rss': 'RSS',
		'home.intro': 'Me gusta la parte del software que la mayoría se salta: tomar algo que funciona en una demo y lograr que aguante en producción. Últimamente eso significa agentes de IA, RAG y toda la plomería alrededor. Cuando algo por fin hace clic, me gusta explicárselo a otros.',
		'home.latest': 'Últimos posts',
		'home.empty': 'Todavía no hay posts. Los primeros vienen en camino.',
		'home.allPosts': 'Todos los posts',
		'about.title': 'Sobre mí',
		'about.description': 'Qué hago, en qué trabajo ahora y cómo contactarme.',
		'about.do': 'Qué hago',
		'about.now': 'Ahora mismo',
		'about.now.1': 'Construyendo agentes de IA con LangGraph y MCP',
		'about.now.2': 'Evaluando LLMs y trazándolos con Langfuse',
		'about.now.3': 'Sirviendo modelos abiertos con vLLM',
		'about.now.4': 'Entregando apps full stack con TypeScript y Python',
		'about.ask': 'Pregúntame sobre',
		'about.ask.1': 'Pipelines de CI/CD',
		'about.ask.2': 'RAG que realmente recupera lo correcto',
		'about.ask.3': 'Convertir un proceso de negocio desordenado en software',
		'about.stack': 'Stack',
		'about.contact': 'Contacto',
		'talks.title': 'Charlas',
		'talks.description': 'Charlas que he dado, con diapositivas y video cuando existen.',
		'talks.empty': 'Todavía no hay charlas listadas. Aparecerán aquí con diapositivas y video.',
		'talks.slides': 'Diapositivas',
		'talks.video': 'Video',
		'blog.title': 'Blog',
		'blog.description': 'Notas sobre llevar agentes de IA, LLMs y RAG de la demo a producción.',
		'blog.all': 'Todos',
		'blog.tags': 'Etiquetas',
		'blog.rss': 'Feed RSS',
		'blog.empty': 'Todavía no hay posts. Los primeros vienen en camino.',
		'blog.tagTitle': 'Posts con la etiqueta {tag}',
		'blog.search': 'Buscar posts',
		'post.readingTime': '{n} min de lectura',
		'post.updated': 'Actualizado',
		'post.toc': 'En esta página',
		'post.prev': 'Post anterior',
		'post.next': 'Post siguiente',
		'post.copy': 'Copiar',
		'post.copied': 'Copiado',
		'post.markdown': 'Leer en Markdown',
		'callout.note': 'Nota',
		'callout.warning': 'Advertencia',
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
