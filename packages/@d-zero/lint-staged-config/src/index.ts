import type { CommandMappings, CommandType, LintStagedCommandMapper } from './types.js';

import path from 'node:path';

import { commands } from './commands.js';
import { defaultMapping } from './default-mapping.js';

export { defaultMapping } from './default-mapping.js';
export type { CommandMappings, CommandType } from './types.js';

export interface DirectoryOptions {
	/**
	 * ファイルを検索するディレクトリ
	 */
	dir?: string;

	/**
	 * 除外するファイルのパターン
	 */
	ignore?: (string | IgnoreMap)[];
}

export type IgnoreMap = Partial<Record<CommandType, string | string[]>>;

/**
 * Wraps a file name so that lint-staged passes it to the command as one argument
 * @param file
 */
function quote(file: string): string {
	// lint-staged はコマンドを string-argv で分解する。エスケープは無いが、空白を挟まずに並ぶ引用区間は
	// 1つの引数につながるので、`"` だけを `'…'` に入れて差し込む
	return `"${file.replaceAll('"', `"'"'"`)}"`;
}

/**
 * Creates a lint-staged command mapper that runs, for each staged file, the linters and
 * formatters mapped to its extension
 * @param dirOptions - The directory to search, or an options object
 * @param mapping - The extension-to-command mapping to use instead of the default
 * @returns A lint-staged command mapper
 * @example
 * ```js
 * // lint-staged.config.mjs
 * import lintStagedConfigGenerator from '@d-zero/lint-staged-config';
 *
 * // `src` の下のファイルだけを対象にする
 * export default lintStagedConfigGenerator('src');
 * ```
 */
export default function lintStagedConfigGenerator(
	dirOptions?: string | DirectoryOptions,
	mapping?: CommandMappings,
): LintStagedCommandMapper {
	return (allStagedFiles) => {
		const commandList: string[] = [];
		const cwd = process.cwd();

		const dir = typeof dirOptions === 'string' ? dirOptions : dirOptions?.dir;
		const ignore = typeof dirOptions === 'string' ? undefined : dirOptions?.ignore;

		const baseDir = dir
			? // 絶対パスかどうか
				path.isAbsolute(dir)
				? // 絶対パスならそのまま
					dir
				: // 相対パスなら絶対パスに変換
					path.resolve(cwd, dir)
			: // 引数がないならカレントディレクトリ
				cwd;

		mapping = mapping ?? defaultMapping;

		for (const [ext, commandTypes] of Object.entries(mapping)) {
			for (const commandType of commandTypes ?? []) {
				const shell = commands[commandType];

				if (!shell) {
					continue;
				}

				const pattern = path
					.resolve(baseDir, '**', `{*.${ext},.*.${ext}}`)
					.replaceAll(path.sep, '/');

				const files = allStagedFiles.map((f) => f.replaceAll(path.sep, '/'));

				let targetFiles = files.filter((file) => path.matchesGlob(file, pattern));

				if (ignore) {
					for (const ignoreMap of ignore) {
						const ignorePattern =
							typeof ignoreMap === 'string' ? ignoreMap : ignoreMap[commandType];
						if (!ignorePattern) {
							continue;
						}
						const ignorePatterns = Array.isArray(ignorePattern)
							? ignorePattern
							: [ignorePattern];
						const absIgnorePatterns = ignorePatterns.map((p) => {
							if (p === path.basename(p)) {
								return path.resolve('**', p).replaceAll(path.sep, '/');
							}
							return path.isAbsolute(p) ? p : path.resolve(baseDir, p);
						});
						targetFiles = targetFiles.filter(
							(file) =>
								!absIgnorePatterns.some((pattern) => path.matchesGlob(file, pattern)),
						);
					}
				}

				if (targetFiles.length === 0) {
					continue;
				}

				commandList.push(shell + ' ' + targetFiles.map((f) => quote(f)).join(' '));
			}
		}

		return commandList;
	};
}
