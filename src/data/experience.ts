import type { Lang } from '../i18n/ui';

export interface Experience {
	company: Record<Lang, string>;
	role: Record<Lang, string>;
	/** YYYY-MM */
	start: string;
	/** YYYY-MM, or null while current. */
	end: string | null;
	summary: Record<Lang, string>;
}

/** Source: the owner's CV (cv-en.tex / cv-es.tex). Oldest first. */
export const experience: Experience[] = [
	{
		company: { en: 'Softbitech Consulting', es: 'Softbitech Consulting' },
		role: { en: 'Full Stack Developer', es: 'Full Stack Developer' },
		start: '2023-01',
		end: '2025-01',
		summary: {
			en: 'Web apps, APIs, databases and CI/CD for consulting clients.',
			es: 'Apps web, APIs, bases de datos y CI/CD para clientes de consultoría.',
		},
	},
	{
		company: { en: 'Freelance', es: 'Independiente' },
		role: { en: 'Full Stack Developer', es: 'Full Stack Developer' },
		start: '2025-02',
		end: '2025-09',
		summary: {
			en: 'End-to-end web apps for education, corporate and public-sector clients.',
			es: 'Apps web de punta a punta para clientes de educación, empresas y sector público.',
		},
	},
	{
		company: { en: 'Lili App', es: 'Lili App' },
		role: { en: 'Full Stack Developer', es: 'Full Stack Developer' },
		start: '2025-10',
		end: '2026-02',
		summary: {
			en: 'An outpatient healthcare platform: scheduling, medical records and clinical documentation.',
			es: 'Una plataforma de salud ambulatoria: agenda, expediente clínico y documentación médica.',
		},
	},
	{
		company: { en: 'Maic', es: 'Maic' },
		role: { en: 'Forward Deployed Engineer', es: 'Forward Deployed Engineer' },
		start: '2026-03',
		end: null,
		summary: {
			en: 'Enterprise AI inside clients’ operations, and the platform it runs on.',
			es: 'IA empresarial dentro de la operación de los clientes, y la plataforma donde corre.',
		},
	},
];

export const education = {
	degree: { en: 'Computer Engineering, cum laude', es: 'Ingeniería Informática, mención cum laude' },
	school: 'Universidad Centroamericana José Simeón Cañas',
	year: 2026,
};
