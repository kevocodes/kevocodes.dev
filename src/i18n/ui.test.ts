import assert from 'node:assert/strict';
import { test } from 'node:test';
import { langFromUrl, localizePath, stripLang } from './ui.ts';

test('langFromUrl reads the /es prefix and defaults to en', () => {
	assert.equal(langFromUrl(new URL('https://kevocodes.dev/es/blog/x')), 'es');
	assert.equal(langFromUrl(new URL('https://kevocodes.dev/es')), 'es');
	assert.equal(langFromUrl(new URL('https://kevocodes.dev/blog/x')), 'en');
	assert.equal(langFromUrl(new URL('https://kevocodes.dev/escape')), 'en');
});

test('stripLang removes only a whole /es segment', () => {
	assert.equal(stripLang('/es'), '/');
	assert.equal(stripLang('/es/about'), '/about');
	assert.equal(stripLang('/escape'), '/escape');
	assert.equal(stripLang('/'), '/');
});

test('localizePath maps a page to its counterpart', () => {
	assert.equal(localizePath('/', 'es'), '/es');
	assert.equal(localizePath('/blog/rag', 'es'), '/es/blog/rag');
	assert.equal(localizePath('/es/blog/rag', 'en'), '/blog/rag');
	assert.equal(localizePath('/es', 'en'), '/');
	assert.equal(localizePath('/es/about', 'es'), '/es/about');
});
