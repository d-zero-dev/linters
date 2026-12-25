import { execFile } from 'node:child_process';
import { mkdtemp, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

import { afterEach, beforeEach, describe, expect, test } from 'vitest';

import { commands } from './commands.js';

const execFileAsync = promisify(execFile);
const require = createRequire(import.meta.url);

describe('commands', () => {
	let dir: string;

	beforeEach(async () => {
		// macOS の一時フォルダはシンボリックリンクなので、除外の判定がずれないように実際のパスにする
		dir = await mkdtemp(path.join(await realpath(tmpdir()), 'lint-staged-config-'));
	});

	afterEach(async () => {
		await rm(dir, { recursive: true });
	});

	// 除外されていなければ、oxlint は違反でエラーになり、oxfmt はファイルを書き換える
	test.each([
		{
			name: 'oxlint',
			configFile: '.oxlintrc.json',
			config: { rules: { 'no-debugger': 'error' }, ignorePatterns: ['ignored.js'] },
			file: 'ignored.js',
			content: 'debugger;\n',
		},
		{
			name: 'oxfmt',
			configFile: '.oxfmtrc.json',
			config: { ignorePatterns: ['ignored.json'] },
			file: 'ignored.json',
			content: '{"a":1}',
		},
	] as const)(
		'$name succeeds without touching the files when all of them are ignored',
		async ({ name, configFile, config, file, content }) => {
			const target = path.join(dir, file);
			await writeFile(path.join(dir, configFile), JSON.stringify(config));
			await writeFile(target, content);

			const bin = path.join(
				path.dirname(require.resolve(`${name}/package.json`)),
				'bin',
				name,
			);
			const args = commands[name].split(' ').slice(1);
			await execFileAsync(process.execPath, [bin, ...args, target], { cwd: dir });

			expect(await readFile(target, 'utf8')).toBe(content);
		},
	);
});
