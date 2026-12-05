import { t } from '../i18n/ui';

// Plain-text "about" for agents (llms.txt, llms-full.txt), built from the home copy so it never drifts.
export const aboutMarkdown = () =>
	[
		t('en', 'home.intro'),
		'',
		`${t('en', 'home.areas')}:`,
		...(['product', 'backend', 'infra', 'ai'] as const).map((a) => `- ${t('en', `home.area.${a}`)}: ${t('en', `home.area.${a}.note`)}`),
		'',
		t('en', 'home.judgment'),
		'',
		'The site is bilingual: English at https://kevocodes.dev/ and Spanish at https://kevocodes.dev/es. Every post, talk and video has a Markdown version: add `.md` to its URL.',
		'',
		'Contact: kevocodes@outlook.com · https://github.com/kevocodes · https://linkedin.com/in/kevocodes',
	].join('\n');
