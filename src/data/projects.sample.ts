import type { Project } from './projects';

/** Sample data for the dev-only /preview/projects page. Never imported by published pages. */
export const sampleProjects: Project[] = [
	{
		slug: 'stackgraft',
		name: 'stackgraft',
		summary: {
			en: 'Run only the services your git worktree changed, grafted onto the stack you already have running.',
			es: 'Levanta solo los servicios que cambió tu worktree de git, injertados en el stack que ya tienes corriendo.',
		},
		stack: ['Shell', 'Docker', 'Git', 'Agent Skills'],
		year: '2026',
		links: { repo: 'https://github.com/kevocodes/stackgraft' },
	},
	{
		slug: 'meac-photobooth',
		name: 'MEAC Photobooth',
		summary: {
			en: 'A photo booth product split into three pieces: an API, a maker app and a downloader.',
			es: 'Un producto de photo booth en tres piezas: una API, una app de creación y un descargador.',
		},
		stack: ['TypeScript'],
		year: '2026',
		links: { repo: 'https://github.com/kevocodes/MEAC-Photobooth-API' },
	},
	{
		slug: 'mujeres-stem',
		name: 'Mujeres STEM',
		summary: {
			en: 'Landing page, API and CMS for a women in STEM initiative.',
			es: 'Landing, API y CMS para una iniciativa de mujeres en STEM.',
		},
		stack: ['TypeScript'],
		year: '2024',
		links: { repo: 'https://github.com/kevocodes/Mujeres-STEM-Landing' },
	},
];
