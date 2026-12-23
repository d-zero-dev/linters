import type { CommandMappings } from './types.js';

/**
 * 拡張子ごとに実行するコマンドの、既定の対応表。
 *
 * ジェネレーターの第2引数は既定の対応表を丸ごと置き換えるので、拡張子を足すだけのときは
 * この対応表を展開して使う。
 *
 * @example
 * ```js
 * import lintStagedConfigGenerator, { defaultMapping } from '@d-zero/lint-staged-config';
 *
 * export default lintStagedConfigGenerator(undefined, {
 * 	...defaultMapping,
 * 	txt: ['textlint', 'cspell'],
 * });
 * ```
 */
export const defaultMapping: CommandMappings = {
	astro: ['oxlint', 'markuplint', 'prettier', 'cspell'],
	cjs: ['oxlint', 'oxfmt', 'cspell'],
	css: ['stylelint', 'oxfmt', 'cspell'],
	cts: ['oxlint', 'oxfmt', 'cspell'],
	html: ['markuplint', 'oxfmt', 'cspell'],
	js: ['oxlint', 'oxfmt', 'cspell'],
	json: ['oxfmt', 'cspell'],
	jsx: ['oxlint', 'markuplint', 'oxfmt', 'cspell'],
	md: ['oxfmt', 'textlint', 'cspell'],
	mdx: ['oxfmt', 'textlint', 'cspell'],
	mjs: ['oxlint', 'oxfmt', 'cspell'],
	mts: ['oxlint', 'oxfmt', 'cspell'],
	pug: ['markuplint', 'prettier', 'cspell'],
	svelte: ['oxlint', 'markuplint', 'oxfmt', 'cspell'],
	ts: ['oxlint', 'oxfmt', 'cspell'],
	tsx: ['oxlint', 'markuplint', 'oxfmt', 'cspell'],
	vue: ['oxlint', 'markuplint', 'oxfmt', 'cspell'],
	yaml: ['oxfmt', 'cspell'],
	yml: ['oxfmt', 'cspell'],
};
