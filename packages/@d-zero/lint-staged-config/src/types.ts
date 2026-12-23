export type TargetFileExtension =
	| 'astro'
	| 'cjs'
	| 'css'
	| 'cts'
	| 'html'
	| 'js'
	| 'json'
	| 'jsx'
	| 'md'
	| 'mdx'
	| 'mjs'
	| 'mts'
	| 'pug'
	| 'svelte'
	| 'ts'
	| 'tsx'
	| 'vue'
	| 'yaml'
	| 'yml';

/**
 * The name of a tool that can be run on staged files. Each name stands for a fixed command line,
 * such as `stylelint` for `stylelint --fix`
 * @example
 * ```ts
 * import type { CommandType } from '@d-zero/lint-staged-config';
 *
 * const commands: CommandType[] = ['prettier', 'cspell'];
 * ```
 */
export type CommandType =
	| 'cspell'
	| 'eslint'
	| 'markuplint'
	| 'oxfmt'
	| 'oxlint'
	| 'prettier'
	| 'puglint'
	| 'stylelint'
	| 'textlint';

/**
 * Maps a file extension, without the dot, to the tools to run on files that have it. Pass one to
 * the generator to replace the default mapping
 * @example
 * ```ts
 * import type { CommandMappings } from '@d-zero/lint-staged-config';
 * import generate, { defaultMapping } from '@d-zero/lint-staged-config';
 *
 * const mapping: CommandMappings = { ...defaultMapping, txt: ['textlint', 'cspell'] };
 *
 * export default generate(undefined, mapping);
 * ```
 */
// The generator matches whatever keys it is given, so the listed extensions only drive
// completion and others can be added
export type CommandMappings = Readonly<
	Partial<Record<TargetFileExtension, CommandType[]>> &
		Record<string, CommandType[] | undefined>
>;

/**
 * @see https://github.com/okonet/lint-staged#example-export-a-function-to-build-your-own-matchers
 */
export type LintStagedCommandMapper = (allStagedFiles: readonly string[]) => string[];
