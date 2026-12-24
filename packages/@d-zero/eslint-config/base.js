import oxlintConfig from '@d-zero/oxlint-config';
import js from '@eslint/js';
import comments from '@eslint-community/eslint-plugin-eslint-comments';
import { flatConfigs as importX } from 'eslint-plugin-import-x';
import { configs as jsdocConfigs } from 'eslint-plugin-jsdoc';
import oxlintPlugin from 'eslint-plugin-oxlint';
import * as regexpPlugin from 'eslint-plugin-regexp';
import eslintPluginUnicorn from 'eslint-plugin-unicorn';
import globals from 'globals';

import { restrictedSyntax } from './restricted-syntax.js';

/**
 * @type {import('eslint').Linter.Config[]}
 */
export const base = [
	{
		ignores: ['**/*.{ts,mts,cts,tsx}'],
	},
	{
		linterOptions: {
			// A comment that suppresses a rule only Oxlint checks looks unused to ESLint, and
			// `--fix` would remove it even though Oxlint needs it
			reportUnusedDisableDirectives: 'off',
		},
	},
	{
		...js.configs.recommended,
		rules: {
			...js.configs.recommended.rules,
			'no-mixed-spaces-and-tabs': 0,
			'no-restricted-syntax': [2, ...restrictedSyntax],
		},
	},
	{
		...eslintPluginUnicorn.configs.recommended,
	},
	{
		rules: {
			// Repo style choices predating the Oxlint migration — not oxlint-overlap
			// suppressions, so keep these off even though both linters enable them by default.
			'unicorn/no-null': 0,
			'unicorn/prefer-ternary': 0,
			'unicorn/no-nested-ternary': 0,
			'unicorn/consistent-destructuring': 0,
			'unicorn/no-array-callback-reference': 0,
			'unicorn/prefer-global-this': 0,
			'unicorn/prefer-query-selector': 0,
			'unicorn/consistent-function-scoping': 0,
			'unicorn/no-anonymous-default-export': 0,
			'unicorn/prefer-string-raw': 0,
			// Abbreviations that the frontend guidelines tell projects to use
			// https://guidelines.d-zero.co.jp/naming/abbreviation.html
			'unicorn/name-replacements': [
				2,
				{
					replacements: {
						btn: false,
						fn: false,
						obj: false,
						prev: false,
						src: false,
						temp: false,
						util: false,
						utils: false,
					},
				},
			],
			// The order of class members is left to each project
			'unicorn/consistent-class-member-order': 0,
			// These remove the asterisks at the start of JSDoc lines. TypeScript then drops the
			// indentation of the lines, so the examples in editor hovers lose theirs, and ESLint
			// does not check TypeScript files, whose comments would keep the asterisks
			'unicorn/no-asterisk-prefix-in-documentation-comments': 0,
			'unicorn/single-line-block-comment-style': 0,
			// Reports `this` in event handlers, which jQuery and `addEventListener` set to the element
			'unicorn/no-this-outside-of-class': 0,
			// Asks for `Iterator.zip()`, which Node.js 26 does not have
			'unicorn/prefer-iterator-zip': 0,
			// Reports the full-width space (U+3000), which is ordinary in Japanese text, and `--fix`
			// replaces it with an escape. The rule has no option to allow a character
			'unicorn/prefer-escaped-irregular-whitespace': 0,
			// oxfmt writes the digits of hexadecimal numbers in lowercase, and this asks for
			// uppercase by default. Oxlint has no option for lowercase, so both configs leave the
			// case to oxfmt instead of ESLint alone checking it
			'unicorn/number-literal-case': 0,
		},
	},
	{
		...regexpPlugin.configs['flat/recommended'],
	},
	{
		...importX.recommended,
		rules: {
			...importX.recommended.rules,
			// `import-x` isn't recognized by `eslint-plugin-oxlint`'s `buildFromOxlintConfig`
			// (it maps oxlint's `import` scope to the `import/` prefix, not `import-x/`), so
			// these overlaps with `@d-zero/oxlint-config` stay disabled manually.
			'import-x/default': 0,
			'import-x/namespace': 0,
			'import-x/no-duplicates': 0,
			'import-x/no-extraneous-dependencies': 2,
			'import-x/no-named-as-default': 0,
			'import-x/no-named-as-default-member': 0,
			'import-x/no-unresolved': 0,
			'import-x/order': [
				2,
				{
					groups: ['type', 'builtin', 'external', 'parent', 'sibling', 'index', 'object'],
					pathGroups: [
						{
							pattern: '@alias/**',
							group: 'parent',
							position: 'before',
						},
					],
					alphabetize: {
						order: 'asc',
					},
					'newlines-between': 'always',
				},
			],
		},
	},
	{
		files: [
			'*.{test,spec}.{js,mjs,json}',
			'*.config.{js,mjs,json}',
			'.*rc.{js,mjs,json}',
		],
		rules: {
			'import-x/no-extraneous-dependencies': 0,
		},
	},
	{
		...jsdocConfigs['flat/recommended'],
	},
	{
		plugins: {
			comments,
		},
	},
	{
		languageOptions: {
			ecmaVersion: 'latest',
			globals: {
				...globals.builtin,
				...globals.nodeBuiltin,
			},
		},
	},
	// Turns off every rule that `@d-zero/oxlint-config` already covers, generated straight from
	// its config object so the two configs can't drift out of sync. `import-x/*` overlaps are
	// handled manually above (see the comment there).
	...oxlintPlugin.buildFromOxlintConfig(oxlintConfig),
	{
		rules: {
			// Oxlint still has these under the names they had before eslint-plugin-unicorn renamed
			// them, so `buildFromOxlintConfig` turns off the old names only.
			// `unicorn/prefer-dom-node-dataset` in Oxlint
			'unicorn/dom-node-dataset': 0,
			// `unicorn/no-array-for-each` in Oxlint
			'unicorn/no-for-each': 0,
			// Both are `unicorn/no-hex-escape` in Oxlint, which asks for `\u001B` where these ask
			// for `\u{1B}` or the character itself
			'unicorn/prefer-literal-ascii': 0,
			'unicorn/prefer-unicode-code-point-escapes': 0,
		},
	},
];
