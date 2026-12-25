import path from 'node:path';

import { describe, test, expect } from 'vitest';

import lintStagedConfigGenerator, { defaultMapping } from './index.js';

/**
 *
 * @param {...string} paths
 */
function resolve(...paths: string[]): string {
	return path.resolve(...paths).replaceAll(path.sep, '/');
}

/**
 *
 * @param {...string} paths
 */
function toRelativePath(...paths: string[]): string[] {
	const cwd = process.cwd().replaceAll(path.sep, '/');
	return paths.map((p) => p.replaceAll(cwd, '.'));
}

describe('lintStagedConfigGenerator', () => {
	test('defaultMapping', () => {
		const config = lintStagedConfigGenerator();
		const commands = toRelativePath(...config([resolve('README.md')]));
		expect(commands).toStrictEqual([
			// Behavior change: 除外したファイルだけのコミットを止めないよう、--no-error-on-unmatched-pattern を付ける
			'oxfmt --write --no-error-on-unmatched-pattern "./README.md"',
			// 'oxfmt --write "./README.md"', // previous
			'textlint "./README.md"',
			'cspell --no-must-find-files --show-suggestions "./README.md"',
		]);
	});

	test.each([
		['a"b.md', `"./a"'"'"b.md"`],
		[`it's "new".md`, `"./it's "'"'"new"'"'".md"`],
	])('passes a file name with a double quote as one argument: %s', (name, argument) => {
		const config = lintStagedConfigGenerator(undefined, { md: ['cspell'] });
		const commands = toRelativePath(...config([resolve(name)]));
		expect(commands).toStrictEqual([
			`cspell --no-must-find-files --show-suggestions ${argument}`,
		]);
	});

	test('ignore option', () => {
		const config = lintStagedConfigGenerator({
			ignore: [resolve('packages', '@d-zero', 'eslint-config', '*')],
		});
		const commands = toRelativePath(
			...config([
				resolve('packages', '@d-zero', 'eslint-config', 'CHANGELOG.md'),
				resolve('packages', '@d-zero', 'lint-staged-config', 'CHANGELOG.md'),
			]),
		);

		expect(commands).toStrictEqual([
			// Behavior change: 除外したファイルだけのコミットを止めないよう、--no-error-on-unmatched-pattern を付ける
			'oxfmt --write --no-error-on-unmatched-pattern "./packages/@d-zero/lint-staged-config/CHANGELOG.md"',
			// 'oxfmt --write "./packages/@d-zero/lint-staged-config/CHANGELOG.md"', // previous
			'textlint "./packages/@d-zero/lint-staged-config/CHANGELOG.md"',
			'cspell --no-must-find-files --show-suggestions "./packages/@d-zero/lint-staged-config/CHANGELOG.md"',
		]);
	});

	test('ts extension mapping uses oxlint and oxfmt', () => {
		const config = lintStagedConfigGenerator();
		const commands = toRelativePath(...config([resolve('src', 'index.ts')]));
		expect(commands).toStrictEqual([
			// Behavior change: 除外したファイルだけのコミットを止めないよう、--no-error-on-unmatched-pattern を付ける
			'oxlint --fix --no-error-on-unmatched-pattern "./src/index.ts"',
			// 'oxlint --fix "./src/index.ts"', // previous
			'oxfmt --write --no-error-on-unmatched-pattern "./src/index.ts"',
			// 'oxfmt --write "./src/index.ts"', // previous
			'cspell --no-must-find-files --show-suggestions "./src/index.ts"',
		]);
	});

	test('vue extension mapping uses oxlint, markuplint and oxfmt', () => {
		const config = lintStagedConfigGenerator();
		const commands = toRelativePath(...config([resolve('src', 'App.vue')]));
		expect(commands).toStrictEqual([
			// Behavior change: 除外したファイルだけのコミットを止めないよう、--no-error-on-unmatched-pattern を付ける
			'oxlint --fix --no-error-on-unmatched-pattern "./src/App.vue"',
			// 'oxlint --fix "./src/App.vue"', // previous
			// Behavior change: markuplint v5 が警告で終了コード 0 になったため、警告でもコミットを止めるよう --no-allow-warnings を付ける
			'markuplint --no-allow-warnings "./src/App.vue"',
			// 'markuplint "./src/App.vue"', // previous
			// Behavior change: 除外したファイルだけのコミットを止めないよう、--no-error-on-unmatched-pattern を付ける
			'oxfmt --write --no-error-on-unmatched-pattern "./src/App.vue"',
			// 'oxfmt --write "./src/App.vue"', // previous
			'cspell --no-must-find-files --show-suggestions "./src/App.vue"',
		]);
	});

	test('css extension mapping uses stylelint and oxfmt', () => {
		const config = lintStagedConfigGenerator();
		const commands = toRelativePath(...config([resolve('src', 'style.css')]));
		expect(commands).toStrictEqual([
			'stylelint --fix "./src/style.css"',
			// Behavior change: 除外したファイルだけのコミットを止めないよう、--no-error-on-unmatched-pattern を付ける
			'oxfmt --write --no-error-on-unmatched-pattern "./src/style.css"',
			// 'oxfmt --write "./src/style.css"', // previous
			'cspell --no-must-find-files --show-suggestions "./src/style.css"',
		]);
	});

	test('defaultMapping can be spread to add an extension', () => {
		const config = lintStagedConfigGenerator(undefined, {
			...defaultMapping,
			php: ['prettier'],
		});
		const commands = toRelativePath(
			...config([resolve('index.php'), resolve('style.css')]),
		);

		expect(commands).toStrictEqual([
			'stylelint --fix "./style.css"',
			// Behavior change: 除外したファイルだけのコミットを止めないよう、--no-error-on-unmatched-pattern を付ける
			'oxfmt --write --no-error-on-unmatched-pattern "./style.css"',
			// 'oxfmt --write "./style.css"', // previous
			'cspell --no-must-find-files --show-suggestions "./style.css"',
			'prettier --write "./index.php"',
		]);
	});

	test('scss is not mapped to any command', () => {
		const config = lintStagedConfigGenerator();
		const commands = config([resolve('src', 'style.scss')]);
		expect(commands).toStrictEqual([]);
	});

	test('html extension mapping uses markuplint and oxfmt', () => {
		const config = lintStagedConfigGenerator();
		const commands = toRelativePath(...config([resolve('src', 'index.html')]));
		expect(commands).toStrictEqual([
			// Behavior change: markuplint v5 が警告で終了コード 0 になったため、警告でもコミットを止めるよう --no-allow-warnings を付ける
			'markuplint --no-allow-warnings "./src/index.html"',
			// 'markuplint "./src/index.html"', // previous
			// Behavior change: 除外したファイルだけのコミットを止めないよう、--no-error-on-unmatched-pattern を付ける
			'oxfmt --write --no-error-on-unmatched-pattern "./src/index.html"',
			// 'oxfmt --write "./src/index.html"', // previous
			'cspell --no-must-find-files --show-suggestions "./src/index.html"',
		]);
	});

	test('json extension mapping uses oxfmt (no oxlint)', () => {
		const config = lintStagedConfigGenerator();
		const commands = toRelativePath(...config([resolve('package.json')]));
		expect(commands).toStrictEqual([
			// Behavior change: 除外したファイルだけのコミットを止めないよう、--no-error-on-unmatched-pattern を付ける
			'oxfmt --write --no-error-on-unmatched-pattern "./package.json"',
			// 'oxfmt --write "./package.json"', // previous
			'cspell --no-must-find-files --show-suggestions "./package.json"',
		]);
	});

	test('yaml extension mapping uses oxfmt', () => {
		const config = lintStagedConfigGenerator();
		const commands = toRelativePath(...config([resolve('config.yaml')]));
		expect(commands).toStrictEqual([
			// Behavior change: 除外したファイルだけのコミットを止めないよう、--no-error-on-unmatched-pattern を付ける
			'oxfmt --write --no-error-on-unmatched-pattern "./config.yaml"',
			// 'oxfmt --write "./config.yaml"', // previous
			'cspell --no-must-find-files --show-suggestions "./config.yaml"',
		]);
	});

	test('pug extension mapping runs markuplint with --no-allow-warnings', () => {
		const config = lintStagedConfigGenerator();
		const commands = toRelativePath(...config([resolve('src', 'index.pug')]));
		expect(commands).toStrictEqual([
			'markuplint --no-allow-warnings "./src/index.pug"',
			'prettier --write "./src/index.pug"',
			'cspell --no-must-find-files --show-suggestions "./src/index.pug"',
		]);
	});

	test('ignore option (IgnoreMap)', () => {
		const config = lintStagedConfigGenerator({
			ignore: [
				resolve('packages', '@d-zero', 'eslint-config', '*'),
				{
					textlint: 'CHANGELOG.md',
				},
			],
		});
		const commands = toRelativePath(
			...config([
				resolve('packages', '@d-zero', 'eslint-config', 'CHANGELOG.md'),
				resolve('packages', '@d-zero', 'lint-staged-config', 'CHANGELOG.md'),
			]),
		);

		expect(commands).toStrictEqual([
			// Behavior change: 除外したファイルだけのコミットを止めないよう、--no-error-on-unmatched-pattern を付ける
			'oxfmt --write --no-error-on-unmatched-pattern "./packages/@d-zero/lint-staged-config/CHANGELOG.md"',
			// 'oxfmt --write "./packages/@d-zero/lint-staged-config/CHANGELOG.md"', // previous
			'cspell --no-must-find-files --show-suggestions "./packages/@d-zero/lint-staged-config/CHANGELOG.md"',
		]);
	});

	test('mapping extended from the exported defaultMapping', () => {
		const config = lintStagedConfigGenerator(
			{},
			{
				...defaultMapping,
				md: ['prettier'],
			},
		);
		const commands = toRelativePath(
			...config([resolve('README.md'), resolve('lint-staged.config.mjs')]),
		);

		expect(commands).toStrictEqual([
			'prettier --write "./README.md"',
			// Behavior change: the default mapping of v6 runs oxlint and oxfmt on .mjs files
			// 'eslint --fix "./lint-staged.config.mjs"', // previous
			// Behavior change: 除外したファイルだけのコミットを止めないよう、--no-error-on-unmatched-pattern を付ける
			'oxlint --fix --no-error-on-unmatched-pattern "./lint-staged.config.mjs"',
			// 'oxlint --fix "./lint-staged.config.mjs"', // previous
			// 'prettier --write "./lint-staged.config.mjs"', // previous
			'oxfmt --write --no-error-on-unmatched-pattern "./lint-staged.config.mjs"',
			// 'oxfmt --write "./lint-staged.config.mjs"', // previous
			'cspell --no-must-find-files --show-suggestions "./lint-staged.config.mjs"',
		]);
	});
});
