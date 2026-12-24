import type { CommandMappings } from './types.js';

/**
 * ファイルの拡張子ごとに、実行するコマンドを定義したデフォルトの設定。
 *
 * 設定を生成する関数の第2引数を指定すると、このデフォルトの設定は使用されない。
 * 一部の拡張子だけを追加・変更するときは、この設定を展開してから上書きする。
 * @example
 * ```js
 * import lintStagedConfigGenerator, { defaultMapping } from '@d-zero/lint-staged-config';
 *
 * export default lintStagedConfigGenerator(
 * 	{},
 * 	{
 * 		...defaultMapping,
 * 		// JSONファイルには`prettier`だけを実行する
 * 		json: ['prettier'],
 * 	},
 * );
 * ```
 */
export const defaultMapping: CommandMappings = {
	astro: ['eslint', 'markuplint', 'prettier', 'cspell'],
	cjs: ['eslint', 'prettier', 'cspell'],
	css: ['stylelint', 'prettier', 'cspell'],
	cts: ['eslint', 'prettier', 'cspell'],
	html: ['markuplint', 'prettier', 'cspell'],
	js: ['eslint', 'prettier', 'cspell'],
	json: ['prettier', 'cspell'],
	jsx: ['eslint', 'markuplint', 'prettier', 'cspell'],
	md: ['prettier', 'textlint', 'cspell'],
	mdx: ['prettier', 'textlint', 'cspell'],
	mjs: ['eslint', 'prettier', 'cspell'],
	mts: ['eslint', 'prettier', 'cspell'],
	pug: ['markuplint', 'prettier', 'cspell'],
	scss: ['stylelint', 'prettier', 'cspell'],
	svelte: ['eslint', 'markuplint', 'prettier', 'cspell'],
	ts: ['eslint', 'prettier', 'cspell'],
	tsx: ['eslint', 'markuplint', 'prettier', 'cspell'],
	vue: ['eslint', 'markuplint', 'prettier', 'cspell'],
	yaml: ['cspell'],
	yml: ['cspell'],
};
